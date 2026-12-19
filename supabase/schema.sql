-- MLS Develop : base de données Supabase
-- À coller en une fois dans Supabase > SQL Editor > New query, puis "Run".

create extension if not exists pgcrypto;

-- ========== Profils ==========
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'client' check (role in ('client','pro','admin')),
  full_name text,
  email text,
  phone text,
  lang text default 'fr',
  company text,
  tva text,
  trades text[] default '{}',
  terms_at timestamptz,
  created_at timestamptz default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

alter table public.profiles enable row level security;
drop policy if exists "profil lecture" on public.profiles;
create policy "profil lecture" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profil creation" on public.profiles;
create policy "profil creation" on public.profiles for insert with check (id = auth.uid() and role in ('client','pro'));
drop policy if exists "profil maj" on public.profiles;
create policy "profil maj" on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (public.is_admin() or (id = auth.uid() and role in ('client','pro')));

-- ========== Annonces des clients ==========
create table if not exists public.annonces (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null default auth.uid() references auth.users on delete cascade,
  trades text[] not null default '{}',
  title text not null,
  description text not null,
  commune text not null,
  cp text,
  budget text,
  delai text,
  date_souhaitee date,
  photos text[] default '{}',
  viz jsonb,
  lang text default 'fr',
  trad jsonb,
  contact_name text not null,
  contact_phone text,
  contact_email text,
  contact_pref text default 'fr',
  status text not null default 'new' check (status in ('new','review','sent','done','closed')),
  qualif text not null default 'todo' check (qualif in ('todo','info','ok')),
  price int check (price between 20 and 40),
  published boolean not null default false,
  published_at timestamptz,
  note text,
  created_at timestamptz default now()
);

create or replace function public.annonce_guard() returns trigger
language plpgsql as $$
begin
  if not public.is_admin() then
    new.status := 'new'; new.qualif := 'todo'; new.published := false;
    new.published_at := null; new.price := null; new.note := null;
  end if;
  return new;
end $$;
drop trigger if exists annonce_guard on public.annonces;
create trigger annonce_guard before insert on public.annonces for each row execute function public.annonce_guard();

alter table public.annonces enable row level security;
drop policy if exists "annonce lecture" on public.annonces;
create policy "annonce lecture" on public.annonces for select using (client_id = auth.uid() or public.is_admin());
drop policy if exists "annonce creation" on public.annonces;
create policy "annonce creation" on public.annonces for insert with check (client_id = auth.uid());
drop policy if exists "annonce suppression" on public.annonces;
create policy "annonce suppression" on public.annonces for delete using (client_id = auth.uid() or public.is_admin());
drop policy if exists "annonce admin" on public.annonces;
create policy "annonce admin" on public.annonces for update using (public.is_admin()) with check (public.is_admin());

-- ========== Contacts débloqués (payés) ==========
create table if not exists public.unlocks (
  id uuid primary key default gen_random_uuid(),
  annonce_id uuid not null references public.annonces on delete cascade,
  pro_id uuid not null references auth.users on delete cascade,
  amount_cents int not null,
  stripe_session text unique,
  payment_intent text,
  visit_status text default 'todo' check (visit_status in ('todo','plan','done')),
  visit_date date,
  devis_amount int,
  created_at timestamptz default now(),
  unique (annonce_id, pro_id)
);
alter table public.unlocks enable row level security;
drop policy if exists "unlock lecture" on public.unlocks;
create policy "unlock lecture" on public.unlocks for select using (pro_id = auth.uid() or public.is_admin());
drop policy if exists "unlock maj" on public.unlocks;
create policy "unlock maj" on public.unlocks for update using (pro_id = auth.uid()) with check (pro_id = auth.uid());
drop policy if exists "unlock admin suppression" on public.unlocks;
create policy "unlock admin suppression" on public.unlocks for delete using (public.is_admin());
revoke insert, update on public.unlocks from anon, authenticated;
grant update (visit_status, visit_date, devis_amount) on public.unlocks to authenticated;

-- Attribution d'un contact après paiement (appelée seulement par le serveur Stripe).
-- Garantit 3 entrepreneurs maximum par chantier, même si deux paient en même temps.
create or replace function public.grant_lead(p_annonce uuid, p_pro uuid, p_session text, p_pi text, p_amount int)
returns text language plpgsql security definer set search_path = public as $$
declare a public.annonces; n int;
begin
  if exists (select 1 from public.unlocks where stripe_session = p_session) then return 'ok'; end if;
  select * into a from public.annonces where id = p_annonce for update;
  if not found or not a.published then return 'closed'; end if;
  if exists (select 1 from public.unlocks where annonce_id = p_annonce and pro_id = p_pro) then return 'duplicate'; end if;
  select count(*) into n from public.unlocks where annonce_id = p_annonce;
  if n >= 3 then return 'full'; end if;
  insert into public.unlocks (annonce_id, pro_id, amount_cents, stripe_session, payment_intent)
    values (p_annonce, p_pro, p_amount, p_session, p_pi);
  if a.status in ('new','review') then update public.annonces set status = 'sent' where id = p_annonce; end if;
  return 'ok';
end $$;
revoke all on function public.grant_lead(uuid,uuid,text,text,int) from public, anon, authenticated;

-- Chantiers visibles par les entrepreneurs (sans les coordonnées du client)
create or replace function public.list_leads()
returns table (id uuid, trades text[], title text, description text, trad jsonb, lang text, commune text, cp text,
  budget text, delai text, date_souhaitee date, photos text[], viz jsonb, price int, taken int, mine boolean, published_at timestamptz)
language sql stable security definer set search_path = public as $$
  select a.id, a.trades, a.title, a.description, a.trad, a.lang, a.commune, a.cp, a.budget, a.delai, a.date_souhaitee,
         a.photos, a.viz, a.price,
         (select count(*)::int from public.unlocks u where u.annonce_id = a.id),
         exists (select 1 from public.unlocks u where u.annonce_id = a.id and u.pro_id = auth.uid()),
         a.published_at
  from public.annonces a
  where a.published
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('pro','admin'))
  order by a.published_at desc
$$;

-- Contacts débloqués par l'entrepreneur connecté
create or replace function public.my_unlocks()
returns table (unlock_id uuid, annonce_id uuid, title text, commune text, contact_name text, contact_phone text,
  contact_email text, contact_pref text, amount_cents int, visit_status text, visit_date date, devis_amount int, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select u.id, a.id, a.title, a.commune, a.contact_name, a.contact_phone, a.contact_email, a.contact_pref,
         u.amount_cents, u.visit_status, u.visit_date, u.devis_amount, u.created_at
  from public.unlocks u join public.annonces a on a.id = u.annonce_id
  where u.pro_id = auth.uid()
  order by u.created_at desc
$$;

-- Suivi d'une annonce pour le client (entrepreneurs, visites, devis)
create or replace function public.annonce_followup(p_annonce uuid)
returns table (company text, phone text, email text, visit_status text, visit_date date, devis_amount int)
language sql stable security definer set search_path = public as $$
  select p.company, p.phone, p.email, u.visit_status, u.visit_date, u.devis_amount
  from public.unlocks u
  join public.profiles p on p.id = u.pro_id
  join public.annonces a on a.id = u.annonce_id
  where u.annonce_id = p_annonce and (a.client_id = auth.uid() or public.is_admin())
  order by u.created_at
$$;

-- ========== Messagerie avec le gestionnaire ==========
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_user uuid not null references auth.users on delete cascade,
  from_admin boolean not null default false,
  body text not null check (length(body) between 1 and 2000),
  ref text,
  created_at timestamptz default now()
);
alter table public.messages enable row level security;
drop policy if exists "msg lecture" on public.messages;
create policy "msg lecture" on public.messages for select using (thread_user = auth.uid() or public.is_admin());
drop policy if exists "msg envoi" on public.messages;
create policy "msg envoi" on public.messages for insert
  with check ((thread_user = auth.uid() and from_admin = false) or (public.is_admin() and from_admin = true));

-- ========== Réalisations et témoignages ==========
create table if not exists public.temoignages (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null default auth.uid() references auth.users on delete cascade,
  role text not null check (role in ('client','pro')),
  first_name text,
  title text not null,
  commune text,
  trade text,
  company text,
  rating int check (rating between 1 and 5),
  body text not null,
  before text[] default '{}',
  after text[] default '{}',
  status text not null default 'pending' check (status in ('pending','published','refused')),
  created_at timestamptz default now(),
  published_at timestamptz
);
alter table public.temoignages enable row level security;
drop policy if exists "temo lecture" on public.temoignages;
create policy "temo lecture" on public.temoignages for select using (status = 'published' or author_id = auth.uid() or public.is_admin());
drop policy if exists "temo creation" on public.temoignages;
create policy "temo creation" on public.temoignages for insert with check (author_id = auth.uid() and status = 'pending');
drop policy if exists "temo admin" on public.temoignages;
create policy "temo admin" on public.temoignages for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "temo suppression" on public.temoignages;
create policy "temo suppression" on public.temoignages for delete using (author_id = auth.uid() or public.is_admin());

-- ========== Photos ==========
insert into storage.buckets (id, name, public) values ('photos', 'photos', true) on conflict (id) do nothing;
drop policy if exists "photos envoi" on storage.objects;
create policy "photos envoi" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos suppression" on storage.objects;
create policy "photos suppression" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Messages en temps réel
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when others then null;
end $$;
-- Droits d'accès (à lancer si "permission denied" : nouveaux projets Supabase sans droits par défaut)
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on all tables in schema public to anon;
grant all on all tables in schema public to service_role;
revoke insert, update on public.unlocks from anon, authenticated;
grant update (visit_status, visit_date, devis_amount) on public.unlocks to authenticated;
grant execute on all functions in schema public to anon, authenticated, service_role;
revoke all on function public.grant_lead(uuid,uuid,text,text,int) from public, anon, authenticated;
grant execute on function public.grant_lead(uuid,uuid,text,text,int) to service_role;
