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
