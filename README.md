# MLS Develop – mise en ligne

Site : https://mlsdevelop.be · Exploité par NITU A.D. CONSTRUCT SRL (BE 1004.737.876)

## Contenu du dossier

| Fichier | Rôle |
| --- | --- |
| `index.html`, `app.js` | Le site (FR/NL) : annonces, espace entrepreneur, messagerie, réalisations, gestion |
| `api/config.js` | Donne au site l'adresse Supabase et la clé publique |
| `api/checkout.js` | Crée le paiement Stripe quand un entrepreneur débloque un contact |
| `api/stripe-webhook.js` | Reçoit la confirmation de Stripe, débloque le contact, rembourse si le chantier est complet |
| `api/ai.js` | Traduction FR/NL et aperçu IA (optionnel) |
| `supabase/schema.sql` | Base de données, règles d'accès, maximum 3 entrepreneurs par chantier |

Ne jamais mettre de clé secrète dans ces fichiers : elles vont seulement dans Vercel (étape 4).

## 1. Supabase : la base de données

1. Supabase > projet **mls-develop** > **SQL Editor** > **New query**.
2. Copier tout le fichier `supabase/schema.sql`, le coller, cliquer **Run**. Résultat attendu : « Success ».
3. **Authentication > Sign In / Providers > Phone** : activer, choisir **Twilio** comme fournisseur SMS et coller les 3 valeurs de Twilio (étape 2).
4. **Authentication > URL Configuration** : Site URL = `https://mlsdevelop.be`.
5. **Project Settings > API** : noter `Project URL`, la clé `anon public` et la clé `service_role` (secrète).

## 2. Twilio : les SMS

1. Créer un compte sur twilio.com avec developmls2@gmail.com.
2. Passer le compte en payant (en essai, les SMS ne partent que vers des numéros vérifiés).
3. Créer un **Messaging Service** avec l'expéditeur « MLSDevelop ».
4. Noter : **Account SID**, **Auth Token**, **Messaging Service SID** → à coller dans Supabase (étape 1.3).

## 3. GitHub : le code

Dépôt **privé** `mls-develop` sur le compte GitHub de MLS Develop, avec tous les fichiers de ce dossier (en gardant les dossiers `api` et `supabase`).

## 4. Vercel : l'hébergement

1. Vercel > **Add New > Project** > importer le dépôt `mls-develop`. Framework : **Other**. Ne rien changer d'autre.
2. Avant **Deploy**, ouvrir **Environment Variables** et ajouter :

| Nom | Valeur |
| --- | --- |
| `SUPABASE_URL` | Project URL de Supabase |
| `SUPABASE_ANON_KEY` | clé anon public de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | clé service_role de Supabase (secrète) |
| `STRIPE_SECRET_KEY` | Stripe > Développeurs > Clés API > clé secrète (`sk_…`) |
| `STRIPE_WEBHOOK_SECRET` | rempli à l'étape 5 (`whsec_…`) |
| `SITE_URL` | `https://mlsdevelop.be` |
| `ANTHROPIC_API_KEY` | optionnel : traduction et aperçu IA (console.anthropic.com, payé à l'usage) |

3. **Deploy**.
4. **Settings > Domains** : ajouter `mlsdevelop.be` et `www.mlsdevelop.be`, puis recopier dans One.com (DNS) exactement les enregistrements que Vercel affiche.
5. Avant le premier vrai paiement : passer Vercel au plan **Pro** (usage commercial obligatoire).

## 5. Stripe : le paiement des contacts

1. Stripe > **Développeurs > Webhooks > Ajouter un endpoint** : `https://mlsdevelop.be/api/stripe-webhook`.
2. Événements : `checkout.session.completed` et `checkout.session.async_payment_succeeded`.
3. Copier le **secret de signature** (`whsec_…`) dans Vercel (`STRIPE_WEBHOOK_SECRET`), puis **Redeploy**.
4. **Paramètres > Moyens de paiement** : activer carte et **Bancontact**.

Conseil : faire d'abord un essai avec les clés de **test** de Stripe (`sk_test_…`, carte 4242 4242 4242 4242), puis remplacer par les vraies clés.

## 6. Devenir gestionnaire

1. Sur mlsdevelop.be, se connecter avec son numéro de GSM et créer son compte.
2. Supabase > SQL Editor, en remplaçant le numéro :

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where phone = '32470123456');
```

(numéro sans le « + », avec l'indicatif 32). Recharger le site : l'onglet « Gestion » apparaît.

## Fonctionnement

- Le client publie gratuitement (connexion par code SMS).
- Le gestionnaire appelle le client, marque « Projet confirmé », fixe le prix (20 à 40 €) et publie.
- L'entrepreneur voit le chantier sans les coordonnées, paie par carte ou Bancontact, et reçoit le contact dès que Stripe confirme.
- Maximum 3 entrepreneurs par chantier ; un 4e paiement simultané est remboursé automatiquement.
- Le prix affiché est le prix payé (TVA comprise) : à valider avec le comptable.
