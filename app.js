(function(){"use strict";
/* Textes FR/NL et listes (repris du prototype) */
const T={fr:{},nl:{
nav_pub:"Publiceren",nav_mine:"Mijn advertenties",nav_admin:"Beheer",
h1:"Uw werf verdient de juiste aannemer.",call_l:"Bel ons",call_p:"Bel ons en vertel over uw project: wij brengen u in contact met meerdere aannemers (maximaal 3). U vergelijkt de offertes en kiest zelf de juiste.",hero_p:"Beschrijf uw werken in twee minuten. Wij bekijken elke aanvraag en geven ze door aan een geschikte vakman, in Brussel en omgeving.",cta:"Mijn advertentie plaatsen",
form_h:"Een advertentie plaatsen",form_lead:"Hoe nauwkeuriger uw beschrijving, hoe sneller we de juiste vakman vinden. U mag in het Frans of Nederlands schrijven: de vertaling gebeurt automatisch.",
lg_work:"1. Uw werken",l_trades:"Soort werken (één of meer)",l_title:"Titel van de advertentie",p_title:"Bv.: Volledige renovatie van een badkamer",l_desc:"Beschrijving",s_desc:"Oppervlakte, huidige staat, gewenst resultaat, materialen…",
lg_where:"2. Waar, wanneer, welk budget",l_commune:"Gemeente",l_cp:"Postcode",l_budget:"Geschat budget",l_delai:"Wanneer?",l_date:"Gewenste datum",s_opt:"Optioneel",
lg_photos:"3. Foto's",d_photos:"Foto's toevoegen",s_photos:"Tot 6 afbeeldingen – sleep ze hierheen of tik om te kiezen",
lg_contact:"4. Uw gegevens",l_name:"Naam en voornaam",l_phone:"Telefoon",l_email:"E-mail",l_pref:"Contacttaal",
consent:"Ik ga ermee akkoord dat MLS Develop deze gegevens bewaart en doorgeeft aan een aannemer die mij over deze werf contacteert. Ik kan op elk moment de verwijdering ervan vragen.",
send:"Mijn advertentie plaatsen",mine_h:"Mijn advertenties",mine_lead:"De advertenties die u vanaf dit account hebt geplaatst.",
adm_h:"Beheerdersruimte",adm_lead:"Alle aanvragen komen hier binnen. Sorteer ze, noteer de gekozen aannemer en volg elke werf op.",p_search:"Zoeken (naam, gemeente, trefwoord…)",
how_h:"Hoe werkt het",s1:"1. U plaatst",s1p:"Soort werken, gemeente, budget, foto's en gewenste datum. Gratis en vrijblijvend.",s2:"2. Wij sorteren",s2p:"Elke aanvraag wordt gelezen en gecontroleerd door onze beheerder, in het Frans of Nederlands.",s3:"3. Een vakman belt u",s3p:"Wij geven uw aanvraag door aan een geschikte aannemer, die u belt voor een offerte.",
foot:"MLS Develop – platform dat klanten en aannemers voor bouw- en renovatiewerken met elkaar in contact brengt. Testversie.",foot_op:"Dienst uitgebaat door",l_cgu:"Gebruiksvoorwaarden",l_priv:"Privacybeleid",foot_bce:"Ondernemings- / btw-nr."}};
const M={
fr:{sending:"Envoi en cours…",uploading:"Envoi des photos…",translating:"Traduction automatique…",ok:"Merci ! Votre annonce est publiée. Nous l'étudions et un entrepreneur vous contactera.",
e_trades:"Choisissez au moins un type de travaux.",e_title:"Donnez un titre à votre annonce.",e_desc:"Décrivez vos travaux (au moins 20 caractères).",e_commune:"Indiquez la commune.",e_name:"Indiquez votre nom.",e_contact:"Indiquez un téléphone ou un e-mail.",e_mail:"L'adresse e-mail ne semble pas valide.",e_consent:"Cochez la case d'accord pour publier.",
e_save:"L'annonce n'a pas pu être enregistrée. Réessayez dans un instant.",e_photo:"Les photos n'ont pas pu être envoyées ; l'annonce est publiée sans elles.",
signin:"Connectez-vous à votre compte pour publier et retrouver vos annonces.",nowrite:"Ce lien vous permet de consulter la page, mais pas encore de publier. Demandez au gestionnaire un accès « Contributeur ».",
loading:"Chargement…",slow:"Les données mettent du temps à arriver. Elles s'afficheront dès que possible.",
mine_empty:"Vous n'avez encore publié aucune annonce.",adm_empty:"Aucune demande pour l'instant. Elles apparaîtront ici dès qu'un client publie.",none_f:"Aucune demande ne correspond à ces filtres.",
del:"Retirer",del_sure:"Confirmer le retrait",sent:"Envoyée",all:"Toutes",alltr:"Tous les métiers",
status:"Statut",pro:"Entrepreneur choisi",note:"Note interne",save:"Enregistrer",saved:"Enregistré",translate:"Traduire",see_orig:"Voir l'original",see_tr:"Voir la traduction",
tr_auto:"Traduit automatiquement du",from_fr:"français",from_nl:"néerlandais",photos:"photos",created:"Publiée le",budget:"Budget",when:"Délai",date:"Date souhaitée",tot:"Demandes au total",tr_fail:"Traduction indisponible pour le moment."},
nl:{sending:"Bezig met verzenden…",uploading:"Foto's verzenden…",translating:"Automatische vertaling…",ok:"Bedankt! Uw advertentie is geplaatst. Wij bekijken ze en een aannemer neemt contact met u op.",
e_trades:"Kies minstens één soort werken.",e_title:"Geef uw advertentie een titel.",e_desc:"Beschrijf uw werken (minstens 20 tekens).",e_commune:"Vul de gemeente in.",e_name:"Vul uw naam in.",e_contact:"Vul een telefoonnummer of e-mail in.",e_mail:"Het e-mailadres lijkt niet geldig.",e_consent:"Vink het akkoord aan om te publiceren.",
e_save:"De advertentie kon niet worden opgeslagen. Probeer het zo meteen opnieuw.",e_photo:"De foto's konden niet worden verzonden; de advertentie is zonder foto's geplaatst.",
signin:"Meld u aan om te publiceren en uw advertenties terug te vinden.",nowrite:"Met deze link kunt u de pagina bekijken, maar nog niet publiceren. Vraag de beheerder om toegang als « Bijdrager ».",
loading:"Laden…",slow:"Het duurt even voor de gegevens binnenkomen. Ze verschijnen zodra mogelijk.",
mine_empty:"U hebt nog geen advertenties geplaatst.",adm_empty:"Nog geen aanvragen. Ze verschijnen hier zodra een klant iets plaatst.",none_f:"Geen aanvragen voor deze filters.",
del:"Intrekken",del_sure:"Intrekken bevestigen",sent:"Verzonden",all:"Alle",alltr:"Alle vakgebieden",
status:"Status",pro:"Gekozen aannemer",note:"Interne notitie",save:"Opslaan",saved:"Opgeslagen",translate:"Vertalen",see_orig:"Origineel tonen",see_tr:"Vertaling tonen",
tr_auto:"Automatisch vertaald uit het",from_fr:"Frans",from_nl:"Nederlands",photos:"foto's",created:"Geplaatst op",budget:"Budget",when:"Termijn",date:"Gewenste datum",tot:"Aanvragen in totaal",tr_fail:"Vertaling momenteel niet beschikbaar."}};
const TRADES=[["toiture","Toiture","Dakwerken"],["plomberie","Plomberie","Sanitair"],["chauffage","Chauffage","Verwarming"],["electricite","Électricité","Elektriciteit"],["carrelage","Carrelage","Tegelwerk"],["sols","Revêtements de sol","Vloeren"],["plafonnage","Plafonnage","Pleisterwerk"],["fauxplafonds","Faux plafonds","Valse plafonds"],["peinture","Peinture","Schilderwerk"],["menuiserie","Menuiserie / châssis","Schrijnwerk / ramen"],["facade","Façade","Gevel"],["isolation","Isolation","Isolatie"],["renovation","Rénovation complète","Totaalrenovatie"],["autre","Autre","Andere"]];
const BUDGET=[["","—","—"],["lt2","Moins de 2 000 €","Minder dan € 2.000"],["2-5","2 000 – 5 000 €","€ 2.000 – 5.000"],["5-15","5 000 – 15 000 €","€ 5.000 – 15.000"],["15-50","15 000 – 50 000 €","€ 15.000 – 50.000"],["gt50","Plus de 50 000 €","Meer dan € 50.000"],["nsp","Je ne sais pas encore","Weet ik nog niet"]];
const DELAI=[["urgent","Urgent (moins de 2 semaines)","Dringend (binnen 2 weken)"],["1m","Dans le mois","Binnen de maand"],["3m","Dans 1 à 3 mois","Binnen 1 tot 3 maanden"],["later","Plus tard / flexible","Later / flexibel"]];
const STAT=[["new","Nouvelle","Nieuw","#0f2a4a"],["review","En examen","In behandeling","#3d7be0"],["sent","Transmise à un pro","Doorgegeven aan vakman","#0b0d10"],["done","Chantier attribué","Werf toegekend","#2d6a4f"],["closed","Refusée / clôturée","Geweigerd / afgesloten","#6b5f57"]];
const COMMUNES=["Anderlecht","Auderghem / Oudergem","Berchem-Sainte-Agathe / Sint-Agatha-Berchem","Bruxelles / Brussel","Etterbeek","Evere","Forest / Vorst","Ganshoren","Ixelles / Elsene","Jette","Koekelberg","Molenbeek-Saint-Jean / Sint-Jans-Molenbeek","Saint-Gilles / Sint-Gillis","Saint-Josse-ten-Noode / Sint-Joost-ten-Node","Schaerbeek / Schaarbeek","Uccle / Ukkel","Watermael-Boitsfort / Watermaal-Bosvoorde","Woluwe-Saint-Lambert / Sint-Lambrechts-Woluwe","Woluwe-Saint-Pierre / Sint-Pieters-Woluwe","Dilbeek","Drogenbos","Zaventem","Vilvoorde","Waterloo","Halle"];
Object.assign(T.nl,{nav_pro:"Aannemers",pro_h:"Ruimte voor aannemers",pro_lead:"Telefonisch gecontroleerde werven in Brussel en omgeving. Elke aanvraag staat open voor maximaal 3 aannemers, en u betaalt enkel de contacten die u ontgrendelt (tussen € 20 en € 40).",
reg_h:"Uw aannemersprofiel aanmaken",company:"Naam van het bedrijf",tva:"Btw-nummer",r_trades:"Uw vakgebieden",reg_terms:"Ik ga akkoord dat de getoonde prijs (tussen € 20 en € 40) wordt aangerekend voor elk klantcontact dat ik ontgrendel. Een ontgrendeld contact wordt niet terugbetaald.",reg_btn:"Mijn profiel aanmaken",
pay_note:"Testversie: hier wordt nog geen kaart gedebiteerd. De beheerder valideert elke ontgrendeling en factureert ze. In de publieke versie wordt de kaartbetaling onmiddellijk afgeschreven.",leads_h:"Beschikbare werven",pend_h:"Te valideren ontgrendelingen",all_h:"Alle aanvragen",
s2:"2. Wij bellen u",s2p:"Onze beheerder belt u om uw project te begrijpen en te bevestigen dat u de werken wilt laten uitvoeren.",s3:"3. Drie offertes, u vergelijkt",s3p:"Maximaal 3 aannemers krijgen uw gegevens, komen langs en bezorgen u een offerte. U vergelijkt en kiest."});
Object.assign(M.fr,{m_wait:"En cours de vérification",m_pros:"Entrepreneurs qui vont vous contacter",m_devis:"Comparaison des devis",best:"le moins cher",pros_w:"entrepreneurs",unlock:"Débloquer le contact",confirm:"Confirmer et payer {p} €",cancel:"Annuler",pay_now:"Le montant est débité dès la confirmation. Maximum 3 entrepreneurs par chantier.",pending:"Demande envoyée – en attente de validation du paiement.",full:"Complet : 3 entrepreneurs ont déjà ce contact.",refused:"Demande refusée par le gestionnaire. Rien n'est débité.",unlocked:"Contact débloqué",devis_l:"Montant de votre devis (€)",devis_send:"Envoyer",devis_ok:"Montant enregistré",e_reg:"Remplissez l'entreprise, la TVA, le téléphone et cochez l'accord.",reg_ok:"Profil créé.",k_unl:"Contacts débloqués",k_spent:"Dépensé (€)",k_pend:"En attente",k_sold:"Contacts vendus",k_bill:"À facturer (€)",qualif:"Appel au client",price_l:"Prix du contact (20 à 40 €)",publish:"Publier aux entrepreneurs",unpub:"Retirer de la vitrine",unpub_sure:"Confirmer le retrait",vitrine:"En vitrine",need_ok:"Appelez d'abord le client et marquez le projet comme confirmé.",priv:"Avant de publier, vérifiez que la description ne contient ni nom, ni téléphone, ni adresse exacte : elle sera visible par les entrepreneurs.",grant:"Paiement reçu – envoyer le contact",refuse:"Refuser",pend_empty:"Aucune demande de déblocage en attente.",granted_l:"Entrepreneurs ayant le contact",sync:"Envoyer le suivi au client",synced:"Suivi envoyé au client",no_devis:"devis en attente",leads_empty:"Aucun chantier disponible pour le moment. Les nouvelles demandes vérifiées apparaissent ici.",gone:"Chantier retiré de la vitrine",tva_s:"TVA",wait_data:"Patientez quelques secondes, les données arrivent."});
Object.assign(M.nl,{m_wait:"Wordt gecontroleerd",m_pros:"Aannemers die contact met u opnemen",m_devis:"Vergelijking van de offertes",best:"de goedkoopste",pros_w:"aannemers",unlock:"Contact ontgrendelen",confirm:"Bevestigen en € {p} betalen",cancel:"Annuleren",pay_now:"Het bedrag wordt afgeschreven bij de bevestiging. Maximaal 3 aannemers per werf.",pending:"Aanvraag verzonden – betaling wordt gevalideerd.",full:"Volzet: 3 aannemers hebben dit contact al.",refused:"Aanvraag geweigerd door de beheerder. Er wordt niets aangerekend.",unlocked:"Contact ontgrendeld",devis_l:"Bedrag van uw offerte (€)",devis_send:"Verzenden",devis_ok:"Bedrag opgeslagen",e_reg:"Vul bedrijf, btw-nummer en telefoon in en vink het akkoord aan.",reg_ok:"Profiel aangemaakt.",k_unl:"Ontgrendelde contacten",k_spent:"Uitgegeven (€)",k_pend:"In afwachting",k_sold:"Verkochte contacten",k_bill:"Te factureren (€)",qualif:"Klant gebeld",price_l:"Prijs van het contact (€ 20 tot 40)",publish:"Publiceren voor aannemers",unpub:"Uit de etalage halen",unpub_sure:"Bevestigen",vitrine:"In de etalage",need_ok:"Bel eerst de klant en markeer het project als bevestigd.",priv:"Controleer vóór publicatie dat de beschrijving geen naam, telefoon of exact adres bevat: aannemers kunnen ze lezen.",grant:"Betaling ontvangen – contact doorsturen",refuse:"Weigeren",pend_empty:"Geen ontgrendelingen in afwachting.",granted_l:"Aannemers met het contact",sync:"Opvolging naar de klant sturen",synced:"Opvolging verzonden",no_devis:"offerte verwacht",leads_empty:"Momenteel geen werven beschikbaar. Nieuwe gecontroleerde aanvragen verschijnen hier.",gone:"Werf uit de etalage gehaald",tva_s:"Btw",wait_data:"Even geduld, de gegevens komen eraan."});
const QUAL=[["todo","À appeler","Nog te bellen"],["info","Veut seulement des infos","Wil enkel informatie"],["ok","Projet confirmé","Project bevestigd"]];
const PRICE_DEF=30,clampPrice=v=>Math.min(40,Math.max(20,Math.round(Number(v)||PRICE_DEF)));
Object.assign(T.nl,{lg_viz:"AI-voorbeeld van uw project",viz_lead:"Onze AI stelt zich het eindresultaat voor op basis van uw beschrijving en foto's. Aannemers begrijpen meteen wat u wilt.",l_wish:"Uw wens (stijl, kleuren, materialen)",p_wish:"Bv.: moderne stijl, antracietgrijze tegels, inloopdouche",viz_btn:"Voorbeeld maken"});
Object.assign(M.fr,{viz_need:"Choisissez le type de travaux et écrivez la description d'abord.",viz_wait:"Création de l'aperçu… (environ 20 à 40 secondes)",viz_fail:"L'aperçu n'a pas pu être créé. Réessayez.",viz_off:"L'aperçu IA n'est pas disponible sur cet appareil.",viz_redo:"Générer un autre aperçu",viz_tag:"Aperçu IA – illustration indicative",viz_pal:"Couleurs",viz_mat:"Matériaux suggérés",viz_ok:"Aperçu ajouté à votre annonce."});
Object.assign(M.nl,{viz_need:"Kies eerst het soort werken en schrijf de beschrijving.",viz_wait:"Voorbeeld wordt gemaakt… (ongeveer 20 tot 40 seconden)",viz_fail:"Het voorbeeld kon niet worden gemaakt. Probeer opnieuw.",viz_off:"Het AI-voorbeeld is niet beschikbaar op dit toestel.",viz_redo:"Ander voorbeeld maken",viz_tag:"AI-voorbeeld – indicatieve illustratie",viz_pal:"Kleuren",viz_mat:"Voorgestelde materialen",viz_ok:"Voorbeeld toegevoegd aan uw advertentie."});
Object.assign(T.nl,{nav_msg:"Berichten",msg_h:"Berichten",msg_lead:"Een vraag over een aannemer, een bezoek of een offerte? Schrijf rechtstreeks naar de beheerder van MLS Develop.",p_msg:"Uw bericht…",msg_send:"Verzenden"});
Object.assign(M.fr,{vis_l:"Visite",vis_d:"Date de visite",ask_q:"Une question ? Écrire au gestionnaire",write_c:"Écrire au client",write_p:"Écrire",th_all:"Toutes",th_c:"Clients",th_p:"Entrepreneurs",th_none:"Aucune conversation pour l'instant.",th_pick:"Choisissez une conversation.",conv_admin:"Gestionnaire MLS Develop",conv_empty:"Pas encore de message. Posez votre question, nous vous répondons rapidement.",ref_gen:"Question générale",you:"Vous",admin_n:"MLS Develop",role_c:"Client",role_p:"Entrepreneur",e_msg:"Le message n'a pas pu être envoyé.",vis_todo:"visite à planifier",vis_plan:"visite prévue",vis_plan_d:"visite prévue le",vis_done:"visite effectuée"});
Object.assign(M.nl,{vis_l:"Bezoek",vis_d:"Datum van het bezoek",ask_q:"Een vraag? Schrijf de beheerder",write_c:"Klant schrijven",write_p:"Schrijven",th_all:"Alle",th_c:"Klanten",th_p:"Aannemers",th_none:"Nog geen gesprekken.",th_pick:"Kies een gesprek.",conv_admin:"Beheerder MLS Develop",conv_empty:"Nog geen berichten. Stel uw vraag, wij antwoorden snel.",ref_gen:"Algemene vraag",you:"U",admin_n:"MLS Develop",role_c:"Klant",role_p:"Aannemer",e_msg:"Het bericht kon niet worden verzonden.",vis_todo:"bezoek te plannen",vis_plan:"bezoek gepland",vis_plan_d:"bezoek gepland op",vis_done:"bezoek uitgevoerd"});
const VIS=[["todo","À planifier","Te plannen"],["plan","Planifiée","Gepland"],["done","Effectuée","Uitgevoerd"]];
Object.assign(T.nl,{nav_tm:"Realisaties",tm_h:"Realisaties en getuigenissen",tm_lead:"Echte werven, met foto's vóór en na, gedeeld door klanten en aannemers van MLS Develop. Elke getuigenis wordt gecontroleerd vóór publicatie.",tm_form_h:"Een realisatie delen",t_role:"U bent",t_first:"Uw voornaam (wordt getoond)",t_title:"Titel van de werf",p_ttitle:"Bv.: Volledige badkamer in Ukkel",t_commune:"Gemeente",t_trade:"Soort werken",t_company:"Betrokken aannemer",t_rating:"Uw score",t_text:"Uw getuigenis",t_before:"Foto's vóór",t_after:"Foto's na",t_max3:"Tot 3 foto's",t_consent:"Ik verklaar dat deze getuigenis een echte werf beschrijft, dat de foto's van mij zijn of dat ik ze mag publiceren, en ik ga akkoord met de publicatie op MLS Develop met mijn voornaam.",t_send:"Mijn getuigenis versturen",tm_adm_h:"Te valideren getuigenissen"});
Object.assign(M.fr,{tm_empty:"Les premières réalisations apparaîtront ici dès qu'elles auront été vérifiées. Partagez la vôtre !",tm_ok:"Merci ! Votre témoignage sera publié après vérification par le gestionnaire.",e_tm:"Remplissez le titre, la commune, le témoignage (20 caractères minimum), au moins une photo après, et cochez la case.",tm_pending:"En attente de vérification",tm_pub:"Publié",tm_ref:"Non publié",tm_publish:"Publier",tm_refuse:"Refuser",tm_remove:"Retirer de la vitrine",tm_before:"Avant",tm_after:"Après",rc:"Client",rp:"Entrepreneur",tm_adm_empty:"Aucun témoignage à valider.",tm_mine:"Mes témoignages",by:"par",tm_photos:"Envoi des photos…"});
Object.assign(M.nl,{tm_empty:"De eerste realisaties verschijnen hier zodra ze gecontroleerd zijn. Deel de uwe!",tm_ok:"Bedankt! Uw getuigenis wordt gepubliceerd na controle door de beheerder.",e_tm:"Vul titel, gemeente en getuigenis (minstens 20 tekens) in, voeg minstens één foto na toe en vink het vakje aan.",tm_pending:"Wacht op controle",tm_pub:"Gepubliceerd",tm_ref:"Niet gepubliceerd",tm_publish:"Publiceren",tm_refuse:"Weigeren",tm_remove:"Uit de etalage halen",tm_before:"Vóór",tm_after:"Na",rc:"Klant",rp:"Aannemer",tm_adm_empty:"Geen getuigenissen te valideren.",tm_mine:"Mijn getuigenissen",by:"door",tm_photos:"Foto's verzenden…"});
const TROLE=[["client","Client – j'ai fait réaliser des travaux","Klant – ik liet werken uitvoeren"],["pro","Entrepreneur – j'ai réalisé ce chantier","Aannemer – ik voerde deze werf uit"]];
/* ===== Textes ajoutés pour la version publique ===== */
Object.assign(T.nl,{guest_note:"Geen account nodig: verstuur uw aanvraag, we bellen u terug om uw project te controleren. Met uw e-mail wordt een klantenruimte aangemaakt om uw advertentie te volgen. Door te plaatsen aanvaardt u onze gebruiksvoorwaarden.",login:"Aanmelden",auth_h:"Aanmelden",auth_lead:"U ontvangt een code per e-mail. Geen wachtwoord nodig.",auth_email:"Uw e-mailadres",auth_send:"Code ontvangen",auth_code:"Code ontvangen per e-mail",auth_verify:"Bevestigen",auth_back:"Ander adres",p_role:"U bent",p_client:"Particulier of klant",p_pro:"Aannemer",p_terms:"Ik aanvaard de gebruiksvoorwaarden en het privacybeleid van MLS Develop.",p_save:"Mijn account aanmaken",sold_h:"Laatst verkochte contacten",pay_note:"Veilige betaling met kaart of Bancontact via Stripe. Het contact van de klant verschijnt zodra de betaling bevestigd is. Is de werf al volzet, dan wordt u automatisch terugbetaald.",foot:"MLS Develop – platform dat klanten en aannemers voor bouw- en renovatiewerken met elkaar in contact brengt."});
Object.assign(M.fr,{e_guest:"Indiquez votre téléphone et votre e-mail : on vous appelle pour vérifier votre projet.",e_slow:"Trop de demandes depuis cette connexion. Réessayez dans une heure ou appelez-nous.",login:"Se connecter",logout:"Se déconnecter",e_cfg:"Le site n'est pas encore configuré. Réessayez plus tard.",e_phone:"Entrez un numéro valide, par exemple +32 470 12 34 56.",e_code:"Code incorrect ou expiré. Réessayez.",code_sent:"Code envoyé par e-mail. Regardez aussi dans les spams.",e_sms:"L'e-mail n'a pas pu être envoyé. Vérifiez l'adresse ou réessayez dans une minute.",e_email:"Entrez une adresse e-mail valide.",e_psave:"Le compte n'a pas pu être créé.",e_prof:"Indiquez votre nom, un téléphone valide et acceptez les conditions.",need_login:"Connectez-vous pour continuer : vous recevrez un code par e-mail.",paid_ok:"Paiement reçu. Le contact du client apparaît ci-dessous dans quelques secondes.",paid_cancel:"Paiement annulé. Rien n'a été débité.",e_full:"Ce chantier est déjà complet.",e_closed:"Ce chantier n'est plus disponible.",e_dup:"Vous avez déjà ce contact.",e_pay:"Le paiement n'a pas pu démarrer. Réessayez.",k_avail:"Chantiers disponibles",sold_empty:"Aucun contact vendu pour l'instant.",st_client_new:"En cours de vérification",unpub_done:"Retiré de la vitrine.",ai_off:"L'aperçu IA n'est pas encore activé.",conv_you:"Vous"});
Object.assign(M.nl,{e_guest:"Vul uw telefoonnummer en e-mail in: we bellen u om uw project te controleren.",e_slow:"Te veel aanvragen vanaf deze verbinding. Probeer over een uur opnieuw of bel ons.",login:"Aanmelden",logout:"Afmelden",e_cfg:"De site is nog niet geconfigureerd. Probeer later opnieuw.",e_phone:"Geef een geldig nummer in, bv. +32 470 12 34 56.",e_code:"Code fout of verlopen. Probeer opnieuw.",code_sent:"Code verzonden per e-mail. Kijk ook in uw spam.",e_sms:"De e-mail kon niet worden verzonden. Controleer het adres of probeer binnen een minuut opnieuw.",e_email:"Geef een geldig e-mailadres in.",e_psave:"Het account kon niet worden aangemaakt.",e_prof:"Vul uw naam en een geldig telefoonnummer in en aanvaard de voorwaarden.",need_login:"Meld u aan om verder te gaan: u ontvangt een code per e-mail.",paid_ok:"Betaling ontvangen. Het contact van de klant verschijnt hieronder binnen enkele seconden.",paid_cancel:"Betaling geannuleerd. Er werd niets aangerekend.",e_full:"Deze werf is al volzet.",e_closed:"Deze werf is niet meer beschikbaar.",e_dup:"U hebt dit contact al.",e_pay:"De betaling kon niet starten. Probeer opnieuw.",k_avail:"Beschikbare werven",sold_empty:"Nog geen contacten verkocht.",st_client_new:"Wordt gecontroleerd",unpub_done:"Uit de etalage gehaald.",ai_off:"Het AI-voorbeeld is nog niet geactiveerd.",conv_you:"U"});

/* ===== Outils ===== */
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>/^https:\/\//.test(String(u||""))?String(u):"";
let L="fr";try{L=localStorage.getItem("mls-lang")||((navigator.language||"").startsWith("nl")?"nl":"fr")}catch(e){}
const m=k=>(M[L]&&M[L][k])||M.fr[k]||k;
const lab=(arr,k)=>{const r=arr.find(a=>a[0]===k);return r?(L==="nl"?r[2]:r[1]):""};
const newId=()=>{try{return crypto.randomUUID()}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
const fmtDate=ts=>{try{return new Date(ts).toLocaleDateString(L==="nl"?"nl-BE":"fr-BE",{day:"numeric",month:"long",year:"numeric"})}catch(e){return""}};
const fmtDay=s=>{if(!s)return"";const [y,mo,d]=String(s).split("-").map(Number);return fmtDate(new Date(y,mo-1,d).getTime())};
const fmtTime=ts=>{try{return new Date(ts).toLocaleString(L==="nl"?"nl-BE":"fr-BE",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return""}};
const money=n=>(Math.round(Number(n)||0)).toLocaleString(L==="nl"?"nl-BE":"fr-BE");
const clampPrice2=v=>Math.min(40,Math.max(20,Math.round(Number(v)||30)));
document.querySelectorAll("[data-t]").forEach(el=>T.fr[el.dataset.t]=el.textContent);
document.querySelectorAll("[data-tp]").forEach(el=>T.fr[el.dataset.tp]=el.placeholder);
const emptyArt=`<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="20" y="30" width="80" height="45" fill="var(--sand)" stroke="var(--line)" stroke-width="2"/><path d="M12 34 60 6l48 28z" fill="var(--brick)"/><rect x="52" y="50" width="16" height="25" fill="var(--line)"/></svg>`;
const empty=(t,extra)=>`<div class="empty">${emptyArt}<p>${esc(t)}</p>${extra||""}</div>`;
const loginBtn=()=>`<button type="button" class="btn" data-login="1">${esc(m("login"))}</button>`;

/* ===== État ===== */
let sbc=null,cfg={},session=null,user=null,profile=null,isAdmin=false;
let photos=[],viz=null,vizBusy=false,mine=[],follow={},leads=[],unl=[],proArm=null,delArm=null;
let admAnn=[],admUnl=[],admProf={},fStat="all",showOrig={},admArm=null;
let msgs=[],threads={},curThread=null,curInfo={},thFilter="all";
let temos=[],myTemos=[],admTemos=[],tmFiles={before:[],after:[]},afterLogin=null;

async function freshToken(){const {data}=await sbc.auth.getSession();return data.session?data.session.access_token:""}
async function api(path,body){
  const r=await fetch("/api/"+path,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+(await freshToken())},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(d.error||"err"),{code:d.error});
  return d;
}
async function uploadFiles(files){
  const out=[];
  for(const f of files){
    const ext=(f.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"jpg";
    const path=`${user.id}/${newId()}.${ext}`;
    const {error}=await sbc.storage.from("photos").upload(path,f,{contentType:f.type||"image/jpeg",upsert:false});
    if(error)throw error;
    out.push(sbc.storage.from("photos").getPublicUrl(path).data.publicUrl);
  }
  return out;
}

/* ===== Langue ===== */
function applyLang(){
  document.documentElement.lang=L;
  document.querySelectorAll("[data-t]").forEach(el=>{const v=T[L][el.dataset.t]??T.fr[el.dataset.t];if(v)el.textContent=v});
  document.querySelectorAll("[data-tp]").forEach(el=>{el.placeholder=T[L][el.dataset.tp]??T.fr[el.dataset.tp]});
  $("#lgFR").className=L==="fr"?"on":"";$("#lgNL").className=L==="nl"?"on":"";
  const chips=(id)=>{const box=$(id);const c=new Set([...box.querySelectorAll("input:checked")].map(i=>i.value));box.innerHTML=TRADES.map(t=>`<label><input type="checkbox" value="${t[0]}" ${c.has(t[0])?"checked":""}><span>${esc(L==="nl"?t[2]:t[1])}</span></label>`).join("")};
  chips("#f-trades");chips("#r-trades");
  const sel=(id,arr,first)=>{const e=$(id),v=e.value;e.innerHTML=(first?`<option value="">${esc(first)}</option>`:"")+arr.map(a=>`<option value="${a[0]}">${esc(L==="nl"?a[2]:a[1])}</option>`).join("");if(v)e.value=v};
  sel("#f-budget",BUDGET);sel("#f-delai",DELAI);sel("#t-trade",TRADES);sel("#ftrade",TRADES,m("alltr"));sel("#ptrade",TRADES,m("alltr"));sel("#t-role",TROLE);
  if(!$("#f-pref").dataset.touched)$("#f-pref").value=L;
  $("#communes").innerHTML=COMMUNES.map(c=>`<option value="${esc(c)}">`).join("");
  $("#t-rating-l").hidden=$("#t-role").value!=="client";
  renderAcct();renderMine();renderPro();renderAdmin();renderThreads();renderConv();renderTemo();
}
$("#lgFR").onclick=()=>{L="fr";try{localStorage.setItem("mls-lang",L)}catch(e){}applyLang()};
$("#lgNL").onclick=()=>{L="nl";try{localStorage.setItem("mls-lang",L)}catch(e){}applyLang()};
$("#f-pref").onchange=e=>e.target.dataset.touched=1;

/* ===== Compte et connexion par code e-mail ===== */
function renderAcct(){
  const b=$("#acctBtn");b.textContent=user?m("logout"):m("login");
  $("#navAdmin").hidden=!isAdmin;$("#gestion").hidden=!isAdmin;
}
function authMsg(kind,t){const b=$("#authMsg");b.hidden=!t;b.className="msg "+kind;b.textContent=t||""}
function showStep(s){for(const id of ["stepEmail","stepCode","stepProfile"])$("#"+id).hidden=id!==s}
function openAuth(next){
  afterLogin=next||null;authMsg("",null);
  if(user&&!profile){prefillProfile();showStep("stepProfile")}else showStep("stepEmail");
  $("#authModal").hidden=false;setTimeout(()=>{const i=$("#authModal input:not([type=checkbox])");if(i&&!$("#authModal form:not([hidden]) input"))return;const f=$("#authModal form:not([hidden]) input");if(f)f.focus()},50);
}
function closeAuth(){$("#authModal").hidden=true}
$("#authClose").onclick=closeAuth;
$("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")closeAuth()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#authModal").hidden)closeAuth()});
$("#acctBtn").onclick=async()=>{if(user){await sbc.auth.signOut();}else openAuth()};
document.addEventListener("click",e=>{if(e.target.closest("[data-login]"))openAuth()});
function normPhone(v){let p=String(v||"").replace(/[\s.\-\/()]/g,"");if(p.startsWith("00"))p="+"+p.slice(2);else if(p.startsWith("0"))p="+32"+p.slice(1);else if(/^32\d/.test(p))p="+"+p;return /^\+\d{8,15}$/.test(p)?p:null}
let authEmail=null;
$("#stepEmail").addEventListener("submit",async e=>{
  e.preventDefault();const em=$("#a-email").value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){authMsg("err",m("e_email"));return}
  if(!sbc){authMsg("err",m("e_cfg"));return}
  const b=$("#a-send");b.disabled=true;
  const {error}=await sbc.auth.signInWithOtp({email:em,options:{shouldCreateUser:true,emailRedirectTo:location.origin}});b.disabled=false;
  if(error){console.error(error);authMsg("err",m("e_sms"));return}
  authEmail=em;$("#a-code").value="";authMsg("ok",m("code_sent"));showStep("stepCode");$("#a-code").focus();
});
$("#a-back").onclick=()=>{authMsg("",null);showStep("stepEmail")};
$("#stepCode").addEventListener("submit",async e=>{
  e.preventDefault();const code=$("#a-code").value.trim();if(!/^\d{6,10}$/.test(code)){authMsg("err",m("e_code"));return}
  const b=$("#a-verify");b.disabled=true;
  const {data,error}=await sbc.auth.verifyOtp({email:authEmail,token:code,type:"email"});b.disabled=false;
  if(error||!data.session){authMsg("err",m("e_code"));return}
  await setSession(data.session);authMsg("",null);
  if(!profile){prefillProfile();showStep("stepProfile")}else finishLogin();
});
function prefillProfile(){
  const it=mine[0];
  if(!$("#p-name").value)$("#p-name").value=$("#f-name").value||(it&&it.contact_name)||"";
  if(!$("#p-phone").value)$("#p-phone").value=$("#f-phone").value||(it&&it.contact_phone)||"";
}
$("#stepProfile").addEventListener("submit",async e=>{
  e.preventDefault();const name=$("#p-name").value.trim();
  const ph=normPhone($("#p-phone").value);
  if(!name||!ph||!$("#p-terms").checked){authMsg("err",m("e_prof"));return}
  const b=$("#p-save");b.disabled=true;
  const row={id:user.id,role:$("#p-role").value,full_name:name,email:user.email||null,phone:ph,lang:L,terms_at:new Date().toISOString()};
  const {error}=await sbc.from("profiles").upsert(row);b.disabled=false;
  if(error){console.error(error);authMsg("err",m("e_psave")+" ("+(error.code||"")+" "+(error.message||"")+")");return}
  await setSession(session);finishLogin();
});
function finishLogin(){closeAuth();const f=afterLogin;afterLogin=null;if(f)setTimeout(f,50)}

async function setSession(s){
  session=s;user=s?s.user:null;profile=null;isAdmin=false;
  if(user){const {data}=await sbc.from("profiles").select("*").eq("id",user.id).maybeSingle();profile=data||null;isAdmin=!!profile&&profile.role==="admin"}
  renderAcct();
  if(user&&profile){
    if(!$("#f-name").value)$("#f-name").value=profile.full_name||"";
    if(!$("#f-phone").value)$("#f-phone").value=profile.phone||"";
    if(!$("#f-email").value)$("#f-email").value=profile.email||"";
  }
  await refreshAll();
}
async function refreshAll(){await Promise.all([loadMine(),loadPro(),loadMsgs(),loadAdmin(),loadTemo()].map(p=>p.catch(e=>console.error(e))))}

/* ===== Publier une annonce ===== */
const fileIn=$("#f-photos"),drop=$("#drop");
function addFiles(list){for(const f of list){if(!f.type.startsWith("image/")||photos.length>=6)continue;photos.push(f)}drawThumbs()}
function drawThumbs(){const box=$("#thumbs");box.innerHTML="";photos.forEach((f,i)=>{const im=document.createElement("img");im.src=URL.createObjectURL(f);im.alt="";im.title="×";im.style.cursor="pointer";im.onclick=()=>{photos.splice(i,1);drawThumbs()};box.append(im)})}
fileIn.onchange=()=>{addFiles(fileIn.files);fileIn.value=""};
drop.ondragover=e=>{e.preventDefault();drop.classList.add("over")};drop.ondragleave=()=>drop.classList.remove("over");
drop.ondrop=e=>{e.preventDefault();drop.classList.remove("over");addFiles(e.dataTransfer.files)};
function say(kind,text){const b=$("#fmsg");b.hidden=!text;b.className="msg "+kind;b.textContent=text||""}
function formErr(){
  const v=id=>$(id).value.trim();
  const trades=[...document.querySelectorAll("#f-trades input:checked")];const email=v("#f-email"),phone=v("#f-phone");
  return !trades.length?"e_trades":!v("#f-title")?"e_title":v("#f-desc").length<20?"e_desc":!v("#f-commune")?"e_commune":!v("#f-name")?"e_name":!email&&!phone?"e_contact":email&&!/^\S+@\S+\.\S+$/.test(email)?"e_mail":!$("#f-consent").checked?"e_consent":"";
}
const formStart=Date.now();
$("#f").addEventListener("submit",e=>{e.preventDefault();const err=formErr();if(err){say("err",m(err));return}if(!user||!profile){guestSubmit();return}submitAnnonce()});
function shrink(f){return new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height));const c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);res(c.toDataURL("image/jpeg",0.82))};im.onerror=()=>res(null);im.src=URL.createObjectURL(f)})}
async function guestSubmit(){
  const v=id=>$(id).value.trim();
  if(!normPhone(v("#f-phone"))||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("#f-email"))){say("err",m("e_guest"));(normPhone(v("#f-phone"))?$("#f-email"):$("#f-phone")).focus();return}
  const btn=$("#send");btn.disabled=true;
  try{
    let pics=[];if(photos.length){say("info",m("uploading"));pics=(await Promise.all(photos.map(shrink))).filter(Boolean)}
    say("info",m("sending"));
    const body={trades:[...document.querySelectorAll("#f-trades input:checked")].map(i=>i.value),title:v("#f-title"),description:v("#f-desc"),commune:v("#f-commune"),cp:v("#f-cp"),budget:$("#f-budget").value,delai:$("#f-delai").value,date_souhaitee:$("#f-date").value,lang:L,name:v("#f-name"),phone:v("#f-phone"),email:v("#f-email"),pref:$("#f-pref").value,consent:$("#f-consent").checked,photos:pics,website:$("#f-web")?$("#f-web").value:"",t:Date.now()-formStart};
    const r=await fetch("/api/publish",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({}));
    if(!r.ok){say("err",m(d.error==="slow_down"?"e_slow":"e_save"));btn.disabled=false;return}
    $("#f").reset();photos=[];drawThumbs();location.href="/merci"+(d.warn?"?w=1":"");
  }catch(x){console.error(x);say("err",m("e_save"));btn.disabled=false}
}
async function submitAnnonce(){
  const err=formErr();if(err){say("err",m(err));return}
  const v=id=>$(id).value.trim();const btn=$("#send");btn.disabled=true;
  try{
    let urls=[],warn="";
    if(photos.length){say("info",m("uploading"));try{urls=await uploadFiles(photos)}catch(x){console.error(x);warn=m("e_photo")}}
    let trad=null;
    if(cfg.ai){say("info",m("translating"));try{const t=await api("ai",{mode:"translate",title:v("#f-title"),desc:v("#f-desc"),to:L==="fr"?"nl":"fr"});trad={lang:L==="fr"?"nl":"fr",title:t.title,desc:t.desc}}catch(x){}}
    say("info",m("sending"));
    const row={client_id:user.id,trades:[...document.querySelectorAll("#f-trades input:checked")].map(i=>i.value),title:v("#f-title"),description:v("#f-desc"),commune:v("#f-commune"),cp:v("#f-cp")||null,budget:$("#f-budget").value||null,delai:$("#f-delai").value||null,date_souhaitee:$("#f-date").value||null,photos:urls,viz:viz||null,lang:L,trad,contact_name:v("#f-name"),contact_phone:v("#f-phone")||null,contact_email:v("#f-email")||null,contact_pref:$("#f-pref").value};
    const {error}=await sbc.from("annonces").insert(row);if(error)throw error;
    $("#f").reset();photos=[];drawThumbs();viz=null;$("#vizOut").innerHTML="";$("#vizMsg").textContent="";$("#vizBtn").textContent=T[L].viz_btn||T.fr.viz_btn;applyLang();
    say("ok",m("ok")+(warn?" "+warn:""));location.href="/merci"+(warn?"?w=1":"");return;
  }catch(x){console.error(x);say("err",m("e_save"))}
  btn.disabled=false;
}

/* ===== Aperçu IA ===== */
function cleanSvg(s){if(typeof s!=="string")return null;s=s.trim();const i=s.indexOf("<svg"),j=s.lastIndexOf("</svg>");if(i<0||j<0)return null;s=s.slice(i,j+6);if(s.length>40000||/<script|<foreignObject|<image|\son\w+\s*=|href\s*=|url\(\s*['"]?(?!#)/i.test(s))return null;if(!/xmlns=/.test(s))s=s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');return s}
function vizHtml(v){
  if(!v||!v.svg)return"";const svg=cleanSvg(v.svg);if(!svg)return"";
  const res=(v.lang===L||!v.resume_tr)?v.resume:v.resume_tr;
  return `<div class="vizbox"><img alt="${esc(m("viz_tag"))}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}"><div><p class="note">${esc(m("viz_tag"))}</p><p>${esc(res||"")}</p>
  ${(v.palette||[]).length?`<b style="font-size:14px">${esc(m("viz_pal"))}</b><div class="sw">${v.palette.map(c=>`<span><i style="background:${/^#[0-9a-f]{6}$/i.test(c.hex)?c.hex:"#ccc"}"></i>${esc(c.nom)}</span>`).join("")}</div>`:""}
  ${(v.materiaux||[]).length?`<b style="font-size:14px">${esc(m("viz_mat"))}</b><ul>${v.materiaux.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div></div>`;
}
$("#vizBtn").addEventListener("click",async()=>{
  if(vizBusy)return;const msg=$("#vizMsg");
  if(!cfg.ai){msg.textContent=m("ai_off");return}
  const trades=[...document.querySelectorAll("#f-trades input:checked")].map(i=>lab(TRADES,i.value));const desc=$("#f-desc").value.trim();
  if(!trades.length||desc.length<10){msg.textContent=m("viz_need");return}
  if(!user||!profile){msg.textContent=m("need_login");openAuth(()=>$("#vizBtn").click());return}
  vizBusy=true;const b=$("#vizBtn");b.disabled=true;msg.textContent=m("viz_wait");
  try{const r=await api("ai",{mode:"preview",trades:trades.join(", "),title:$("#f-title").value.trim(),desc,wish:$("#f-wish").value.trim(),lang:L});
    viz={...r,lang:L,wish:$("#f-wish").value.trim(),at:Date.now()};$("#vizOut").innerHTML=vizHtml(viz);msg.textContent=m("viz_ok");b.textContent=m("viz_redo");
  }catch(x){console.error(x);msg.textContent=x.code==="ai_off"?m("ai_off"):m("viz_fail")}
  vizBusy=false;b.disabled=false;
});

/* ===== Affichage commun ===== */
function statusPill(k,client){if(client&&(k==="new"||k==="review"))return `<span class="st" style="background:var(--soft)">${esc(m("st_client_new"))}</span>`;const s=STAT.find(a=>a[0]===k);return s?`<span class="st" style="background:${s[3]}">${esc(L==="nl"?s[2]:s[1])}</span>`:""}
function textOf(it,force){const d=it.description??it.desc;const useTr=!force&&it.lang!==L&&it.trad&&it.trad.lang===L;return useTr?{title:it.trad.title,desc:it.trad.desc,tr:true}:{title:it.title,desc:d,tr:false}}
function photosHtml(arr){arr=(arr||[]).map(safeUrl).filter(Boolean);return arr.length?`<div class="thumbs">${arr.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join("")}</div>`:""}
function metaHtml(it){return `<div class="meta"><span>${esc(it.commune)}${it.cp?" "+esc(it.cp):""}</span>${it.budget?`<span>${esc(m("budget"))} : ${esc(lab(BUDGET,it.budget))}</span>`:""}${it.delai?`<span>${esc(m("when"))} : ${esc(lab(DELAI,it.delai))}</span>`:""}${it.date_souhaitee?`<span>${esc(m("date"))} : ${esc(fmtDay(it.date_souhaitee))}</span>`:""}</div><div class="tags">${(it.trades||[]).map(k=>`<span class="tag">${esc(lab(TRADES,k))}</span>`).join("")}</div>`}
function visText(v){if(!v||!v.visit_status)return"";if(v.visit_status==="done")return m("vis_done")+(v.visit_date?" ("+fmtDay(v.visit_date)+")":"");if(v.visit_status==="plan")return v.visit_date?m("vis_plan_d")+" "+fmtDay(v.visit_date):m("vis_plan");return m("vis_todo")}
function devisBars(rows){const r=rows.filter(x=>x.amount>0).sort((a,b)=>a.amount-b.amount);if(!r.length)return"";const max=r[r.length-1].amount;
  return `<div class="bars">${r.map((x,i)=>`<div class="bar ${i===0&&r.length>1?"best":""}"><span>${esc(x.label)}</span><div style="width:${Math.max(4,x.amount/max*100)}%"></div><b>${esc(money(x.amount))} €${i===0&&r.length>1?" · "+esc(m("best")):""}</b></div>`).join("")}</div>`}
function slotsHtml(n){return `<div class="slots">${[0,1,2].map(i=>`<i class="${i<n?"on":""}"></i>`).join("")}<span class="note">${n}/3 ${esc(m("pros_w"))}</span></div>`}
function contactBlock(c){return `<div class="contact"><b>${esc(c.name||"")}</b>${c.phone?`<span>${esc(T[L].l_phone||T.fr.l_phone)} : <a href="tel:${esc(String(c.phone).replace(/[^\d+]/g,""))}">${esc(c.phone)}</a></span>`:""}${c.email?`<span>${esc(T[L].l_email||T.fr.l_email)} : <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></span>`:""}<span>${esc(T[L].l_pref||T.fr.l_pref)} : ${c.pref==="nl"?"Nederlands":"Français"}</span></div>`}

/* ===== Mes annonces (client) ===== */
async function loadMine(){
  if(!user){mine=[];renderMine();return}
  const {data}=await sbc.from("annonces").select("*").eq("client_id",user.id).order("created_at",{ascending:false});
  mine=data||[];follow={};
  await Promise.all(mine.map(async a=>{const {data:f}=await sbc.rpc("annonce_followup",{p_annonce:a.id});follow[a.id]=f||[]}));
  renderMine();
}
function renderMine(){
  const box=$("#mine");if(!sbc)return;
  if(!user){box.innerHTML=empty(m("need_login"),loginBtn());return}
  if(!mine.length){box.innerHTML=empty(m("mine_empty"),`<a class="btn" href="#publier">${esc(T[L].cta||T.fr.cta)}</a>`);return}
  box.innerHTML=mine.map(it=>{const t=textOf(it),f=follow[it.id]||[];
    return `<article class="card ann"><div class="row" style="justify-content:space-between"><h3>${esc(t.title)}</h3>${statusPill(it.status,true)}</div>
    <div class="meta"><span>${esc(m("created"))} ${esc(fmtDate(it.created_at))}</span></div>${metaHtml(it)}
    <p class="desc">${esc(t.desc)}</p>${vizHtml(it.viz)}${photosHtml(it.photos)}
    ${f.length?`<div class="contact"><b>${esc(m("m_pros"))} (${f.length}/3)</b>${f.map(p=>`<span>${esc(p.company||"")}${p.phone?" – "+esc(p.phone):""}${p.visit_status?" · "+esc(visText(p)):""}${p.devis_amount?"":" · "+esc(m("no_devis"))}</span>`).join("")}</div>
    ${f.some(p=>p.devis_amount)?`<div><div class="note" style="margin-bottom:6px">${esc(m("m_devis"))}</div>${devisBars(f.map(p=>({label:p.company||"",amount:p.devis_amount})))}</div>`:""}`:""}
    <div class="row"><button class="btn ghost sm" data-del="${esc(it.id)}">${esc(m(delArm===it.id?"del_sure":"del"))}</button><a class="linkbtn" href="#messages">${esc(m("ask_q"))}</a></div></article>`}).join("");
}
$("#mine").addEventListener("click",async e=>{
  const b=e.target.closest("[data-del]");if(!b)return;const id=b.dataset.del;
  if(delArm!==id){delArm=id;renderMine();return}
  delArm=null;const {error}=await sbc.from("annonces").delete().eq("id",id);if(error)console.error(error);loadMine();if(isAdmin)loadAdmin().catch(e=>console.error(e));
});

/* ===== Espace entrepreneur ===== */
async function loadPro(){
  if(!user||!profile||!(profile.role==="pro"||isAdmin)){leads=[];unl=[];renderPro();return}
  const [a,b]=await Promise.all([sbc.rpc("list_leads"),sbc.rpc("my_unlocks")]);
  leads=a.data||[];unl=b.data||[];renderPro();
}
function renderPro(){
  if(!sbc)return;
  const gate=$("#proGate"),reg=$("#reg"),body=$("#proBody");
  if(!user||!profile){gate.hidden=false;gate.innerHTML=`${esc(m("need_login"))} ${loginBtn()}`;reg.hidden=body.hidden=true;return}
  gate.hidden=true;
  if(profile.role!=="pro"&&!isAdmin){
    reg.hidden=false;body.hidden=true;
    if(!$("#r-name").value)$("#r-name").value=profile.full_name||"";if(!$("#r-phone").value)$("#r-phone").value=profile.phone||"";if(!$("#r-email").value)$("#r-email").value=profile.email||"";
    return;
  }
  reg.hidden=true;body.hidden=false;
  const a=document.activeElement;if(a&&a.closest&&a.closest("#proList")&&a.tagName==="INPUT")return;
  const spent=unl.reduce((s,u)=>s+(u.amount_cents||0),0)/100;
  $("#proKpis").innerHTML=`<div><b>${leads.filter(l=>!l.mine&&l.taken<3).length}</b><span>${esc(m("k_avail"))}</span></div><div><b>${unl.length}</b><span>${esc(m("k_unl"))}</span></div><div><b>${esc(money(spent))}</b><span>${esc(m("k_spent"))}</span></div>`;
  const tf=$("#ptrade").value;const byId={};unl.forEach(u=>byId[u.annonce_id]=u);
  const cards=leads.filter(l=>!tf||(l.trades||[]).includes(tf)).map(l=>{
    const u=byId[l.id],t=textOf(l);let act="";
    if(u)act=unlockedHtml(u);
    else if(l.taken>=3)act=`<p class="note">${esc(m("full"))}</p>`;
    else if(proArm===l.id)act=`<div class="row"><button class="btn" data-confirm="${esc(l.id)}">${esc(m("confirm").replace("{p}",l.price))}</button><button class="btn ghost" data-cancel="1">${esc(m("cancel"))}</button></div><p class="note">${esc(m("pay_now"))}</p>`;
    else act=`<div class="row"><span class="price">${esc(l.price)} €</span><button class="btn" data-unlock="${esc(l.id)}">${esc(m("unlock"))}</button></div>`;
    return `<article class="card ann"><div class="row" style="justify-content:space-between"><h3>${esc(t.title)}</h3>${slotsHtml(l.taken)}</div>${metaHtml(l)}<p class="desc">${esc(t.desc)}</p>${vizHtml(l.viz)}${photosHtml(l.photos)}<div data-act="${esc(l.id)}">${act}</div></article>`});
  for(const u of unl)if(!leads.some(l=>l.id===u.annonce_id))cards.push(`<article class="card ann"><h3>${esc(u.title)}</h3><div class="meta"><span>${esc(u.commune)}</span><span>${esc(m("gone"))}</span></div>${unlockedHtml(u)}</article>`);
  $("#proList").innerHTML=cards.length?cards.join(""):empty(m("leads_empty"));
}
function unlockedHtml(u){
  return `<div class="msg ok">${esc(m("unlocked"))}</div>${contactBlock({name:u.contact_name,phone:u.contact_phone,email:u.contact_email,pref:u.contact_pref})}
  <div class="admin-grid"><label class="f"><span>${esc(m("vis_l"))}</span><select data-ve>${VIS.map(a=>`<option value="${a[0]}" ${(u.visit_status||"todo")===a[0]?"selected":""}>${esc(L==="nl"?a[2]:a[1])}</option>`).join("")}</select></label>
  <label class="f"><span>${esc(m("vis_d"))}</span><input type="date" data-vd value="${esc(u.visit_date||"")}"></label>
  <label class="f"><span>${esc(m("devis_l"))}</span><input type="number" min="0" step="1" data-dv value="${u.devis_amount?esc(u.devis_amount):""}"></label></div>
  <div class="row"><button class="btn sm" data-devis="${esc(u.unlock_id)}">${esc(m("save"))}</button><a class="linkbtn" href="#messages">${esc(m("ask_q"))}</a><span class="trad" data-ok></span></div>`;
}
$("#ptrade").addEventListener("change",renderPro);
$("#proList").addEventListener("click",async e=>{
  const u=e.target.closest("[data-unlock]"),c=e.target.closest("[data-confirm]"),x=e.target.closest("[data-cancel]"),d=e.target.closest("[data-devis]");
  if(u){proArm=u.dataset.unlock;renderPro();return}
  if(x){proArm=null;renderPro();return}
  if(c){const id=c.dataset.confirm;c.disabled=true;
    try{const r=await api("checkout",{annonce_id:id});location.href=r.url}
    catch(err){c.disabled=false;const box=c.closest("[data-act]");const k={full:"e_full",closed:"e_closed",duplicate:"e_dup"}[err.code]||"e_pay";box.insertAdjacentHTML("beforeend",`<p class="msg err">${esc(m(k))}</p>`);setTimeout(loadPro,1500)}
    return}
  if(d){const card=d.closest(".card");const ok=card.querySelector("[data-ok]");const amount=Math.round(Number(card.querySelector("[data-dv]").value))||null;
    d.disabled=true;const {error}=await sbc.from("unlocks").update({visit_status:card.querySelector("[data-ve]").value,visit_date:card.querySelector("[data-vd]").value||null,devis_amount:amount&&amount>0?amount:null}).eq("id",d.dataset.devis);
    d.disabled=false;ok.textContent=error?m("e_save"):"✓ "+m("devis_ok");if(!error)loadPro()}
});
$("#reg").addEventListener("submit",async e=>{
  e.preventDefault();const v=id=>$(id).value.trim(),box=$("#rmsg");const show=(k,t)=>{box.hidden=false;box.className="msg "+k;box.textContent=t};
  if(!v("#r-company")||!v("#r-tva")||!v("#r-phone")||!$("#r-terms").checked){show("err",m("e_reg"));return}
  const b=$("#rsend");b.disabled=true;
  const {error}=await sbc.from("profiles").update({role:"pro",company:v("#r-company"),tva:v("#r-tva"),full_name:v("#r-name")||profile.full_name,phone:v("#r-phone"),email:v("#r-email")||profile.email,trades:[...document.querySelectorAll("#r-trades input:checked")].map(i=>i.value),terms_at:new Date().toISOString()}).eq("id",user.id);
  b.disabled=false;if(error){console.error(error);show("err",m("e_save"));return}
  box.hidden=true;await setSession(session);
});

/* ===== Messagerie ===== */
function seenGet(k){try{return Number(localStorage.getItem("mls-seen-"+k))||0}catch(e){return 0}}
function seenSet(k,v){try{localStorage.setItem("mls-seen-"+k,String(v))}catch(e){}}
async function loadMsgs(){
  if(!user||!profile){msgs=[];threads={};curThread=null;renderMsgGate();return}
  $("#msgGate").hidden=true;$("#chat").hidden=false;
  if(isAdmin){
    $("#chat").classList.remove("solo");$("#threads").hidden=false;
    const {data}=await sbc.from("messages").select("*").order("created_at",{ascending:true}).limit(2000);
    const all=data||[];const t={};
    for(const x of all){const o=t[x.thread_user]||(t[x.thread_user]={msgs:[]});o.msgs.push(x)}
    const ids=Object.keys(t);
    if(ids.length){const {data:ps}=await sbc.from("profiles").select("id,full_name,company,role").in("id",ids);for(const p of ps||[])admProf[p.id]=p}
    for(const id of ids){const last=t[id].msgs[t[id].msgs.length-1];const p=admProf[id]||{};Object.assign(t[id],{name:p.company||p.full_name||"?",role:p.role==="pro"?"pro":"client",lastAt:new Date(last.created_at).getTime(),lastText:last.body,lastFrom:last.from_admin?"admin":"user"})}
    threads=t;msgs=curThread&&t[curThread]?t[curThread].msgs:(curThread?[]:[]);
  }else{
    $("#chat").classList.add("solo");$("#threads").hidden=true;curThread=user.id;
    const {data}=await sbc.from("messages").select("*").eq("thread_user",user.id).order("created_at",{ascending:true}).limit(500);
    msgs=data||[];
  }
  renderThreads();renderConv();badge();
}
function renderMsgGate(){const g=$("#msgGate");if(!sbc)return;if(!user||!profile){g.hidden=false;g.innerHTML=`${esc(m("need_login"))} ${loginBtn()}`;$("#chat").hidden=true;badge()}}
function badge(){
  let n=0;
  if(isAdmin)n=Object.entries(threads).filter(([id,t])=>t.lastFrom==="user"&&t.lastAt>seenGet(id)).length;
  else if(msgs.length){const last=msgs[msgs.length-1];if(last.from_admin&&new Date(last.created_at).getTime()>seenGet(user.id))n=1}
  const b=$("#msgBadge");b.hidden=!n;b.textContent=n;
}
function renderThreads(){
  if(!isAdmin||!sbc)return;
  $("#thFilters").innerHTML=[["all",m("th_all")],["client",m("th_c")],["pro",m("th_p")]].map(([k,n])=>`<button type="button" data-thf="${k}" class="${thFilter===k?"on":""}">${esc(n)}</button>`).join("");
  const list=Object.entries(threads).filter(([,t])=>thFilter==="all"||t.role===thFilter).sort((a,b)=>b[1].lastAt-a[1].lastAt);
  $("#thList").innerHTML=list.length?list.map(([id,t])=>{const un=t.lastFrom==="user"&&t.lastAt>seenGet(id);return `<button type="button" class="th ${id===curThread?"on":""}" data-th="${esc(id)}"><b><span>${esc(t.name)}</span>${un?'<i class="dot"></i>':""}</b><small>${esc(m(t.role==="pro"?"role_p":"role_c"))} · ${esc(fmtTime(t.lastAt))}</small><small>${esc(t.lastText||"")}</small></button>`}).join(""):`<p class="note">${esc(m("th_none"))}</p>`;
}
function refOptions(){
  let opts=[["",m("ref_gen")]];
  if(!isAdmin){for(const it of mine)opts.push(["a:"+it.id,it.title]);for(const u of unl)opts.push(["l:"+u.annonce_id,u.title])}
  else if(curThread){for(const it of admAnn.filter(i=>i.client_id===curThread))opts.push(["a:"+it.id,it.title])}
  const sel=$("#msgRef"),v=sel.value;sel.innerHTML=opts.map(o=>`<option value="${esc(o[0])}">${esc(o[1])}</option>`).join("");sel.value=opts.some(o=>o[0]===v)?v:"";
}
function refTitle(ref){if(!ref)return"";const k=ref.slice(0,1),id=ref.slice(2);const it=mine.find(i=>i.id===id)||admAnn.find(i=>i.id===id)||unl.find(u=>u.annonce_id===id)||leads.find(l=>l.id===id);return it?it.title:""}
function renderConv(){
  if(!sbc||!user||!profile)return;
  const head=$("#convHead"),box=$("#convList");
  if(!curThread){head.textContent=m("th_pick");box.innerHTML="";$("#msgForm").hidden=true;return}
  $("#msgForm").hidden=false;const t=threads[curThread]||curInfo;
  head.textContent=isAdmin?((t.name||"?")+" · "+m(t.role==="pro"?"role_p":"role_c")):m("conv_admin");
  refOptions();
  if(!msgs.length){box.innerHTML=`<p class="note">${esc(m("conv_empty"))}</p>`;return}
  box.innerHTML=msgs.map(x=>{const me=isAdmin?x.from_admin:!x.from_admin;const rt=refTitle(x.ref);return `<div class="bub ${me?"me":""}">${rt?`<span class="tag">${esc(rt)}</span><br>`:""}${esc(x.body)}<small>${esc(me?m("conv_you"):(isAdmin?(t.name||""):m("admin_n")))} · ${esc(fmtTime(x.created_at))}</small></div>`}).join("");
  box.scrollTop=box.scrollHeight;
  if(location.hash==="#messages"){const last=msgs[msgs.length-1];seenSet(isAdmin?curThread:user.id,new Date(last.created_at).getTime());badge();if(isAdmin)renderThreads()}
}
function openThread(id,info){curThread=id;curInfo=info||{};msgs=threads[id]?threads[id].msgs:[];renderThreads();renderConv()}
$("#thFilters").addEventListener("click",e=>{const b=e.target.closest("[data-thf]");if(b){thFilter=b.dataset.thf;renderThreads()}});
$("#thList").addEventListener("click",e=>{const b=e.target.closest("[data-th]");if(b)openThread(b.dataset.th)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-msg]");if(!b||!isAdmin)return;openThread(b.dataset.msg,{role:b.dataset.role,name:b.dataset.name});location.hash="#messages";$("#messages").scrollIntoView()});
$("#msgForm").addEventListener("submit",async e=>{
  e.preventDefault();const ta=$("#msgText"),text=ta.value.trim(),err=$("#msgErr");if(!text||!curThread)return;
  const btn=$("#msgSend");btn.disabled=true;err.textContent="";
  const {error}=await sbc.from("messages").insert({thread_user:curThread,from_admin:isAdmin,body:text.slice(0,2000),ref:$("#msgRef").value||null});
  btn.disabled=false;if(error){console.error(error);err.textContent=m("e_msg");return}
  ta.value="";await loadMsgs();
});

/* ===== Réalisations et témoignages ===== */
async function loadTemo(){
  if(!sbc)return;
  const {data}=await sbc.from("temoignages").select("*").eq("status","published").order("published_at",{ascending:false}).limit(60);
  temos=data||[];
  if(user){const {data:d}=await sbc.from("temoignages").select("id,title,status,created_at").eq("author_id",user.id).order("created_at",{ascending:false});myTemos=d||[]}else myTemos=[];
  if(isAdmin){const {data:d}=await sbc.from("temoignages").select("*").neq("status","refused").order("created_at",{ascending:false}).limit(200);admTemos=d||[]}
  renderTemo();
}
function tmSide(arr,cls,label){arr=(arr||[]).map(safeUrl).filter(Boolean);if(!arr.length)return `<figure class="${cls}"><div class="noimg"></div><figcaption>${esc(label)}</figcaption></figure>`;
  return `<figure class="${cls}"><a href="${esc(arr[0])}" target="_blank" rel="noopener"><img src="${esc(arr[0])}" alt="${esc(label)}" loading="lazy"></a><figcaption>${esc(label)}</figcaption>${arr.length>1?`<div class="more">${arr.slice(1).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join("")}</div>`:""}</figure>`}
function tmCard(t,extra){
  const r=Math.max(1,Math.min(5,t.rating|0));const stars=t.role==="client"&&t.rating?`<div class="stars" aria-label="${r}/5">${"★".repeat(r)}<span style="color:var(--line)">${"★".repeat(5-r)}</span></div>`:"";
  return `<article class="card tm"><div class="ba">${tmSide(t.before,"before",m("tm_before"))}${tmSide(t.after,"after",m("tm_after"))}</div>
  <div class="row" style="justify-content:space-between"><h3>${esc(t.title)}</h3><span class="tag">${esc(m(t.role==="pro"?"rp":"rc"))}</span></div>${stars}
  <div class="meta"><span>${esc(t.commune||"")}</span>${t.trade?`<span>${esc(lab(TRADES,t.trade))}</span>`:""}${t.company?`<span>${esc(t.company)}</span>`:""}<span>${esc(fmtDate(t.published_at||t.created_at))}</span></div>
  <p class="desc">${esc(t.body)}</p><p class="note">${esc(m("by"))} ${esc(t.first_name||"")}</p>${extra||""}</article>`}
function renderTemo(){
  if(!sbc)return;
  $("#tmGallery").innerHTML=temos.length?temos.map(t=>tmCard(t)).join(""):`<div class="empty" style="grid-column:1/-1">${emptyArt}<p>${esc(m("tm_empty"))}</p></div>`;
  $("#tmMine").innerHTML=myTemos.length?`<h3 class="sub">${esc(m("tm_mine"))}</h3><div class="list">${myTemos.map(t=>`<div class="row"><b>${esc(t.title)}</b><span class="st" style="background:${t.status==="published"?"var(--ok)":"var(--soft)"}">${esc(m(t.status==="published"?"tm_pub":t.status==="refused"?"tm_ref":"tm_pending"))}</span></div>`).join("")}</div>`:"";
  if(!isAdmin)return;
  $("#tmPend").innerHTML=admTemos.length?admTemos.map(t=>tmCard(t,`<div class="row">${t.status==="pending"?`<button class="btn sm" data-tpub="${esc(t.id)}">${esc(m("tm_publish"))}</button><button class="btn ghost sm" data-tref="${esc(t.id)}">${esc(m("tm_refuse"))}</button>`:`<span class="st" style="background:var(--ok)">${esc(m("tm_pub"))}</span><button class="btn ghost sm" data-tref="${esc(t.id)}">${esc(m("tm_remove"))}</button>`}<button class="btn ghost sm" type="button" data-msg="${esc(t.author_id)}" data-role="${t.role==="pro"?"pro":"client"}" data-name="${esc(t.first_name||"")}">${esc(m("write_p"))}</button></div>`)).join(""):`<div class="empty"><p>${esc(m("tm_adm_empty"))}</p></div>`;
}
$("#t-role").addEventListener("change",e=>{$("#t-rating-l").hidden=e.target.value!=="client";if(e.target.value==="pro"&&profile&&profile.company&&!$("#t-company").value)$("#t-company").value=profile.company});
for(const k of ["before","after"]){const inp=$("#t-"+k);inp.addEventListener("change",()=>{for(const f of inp.files)if(f.type.startsWith("image/")&&tmFiles[k].length<3)tmFiles[k].push(f);inp.value="";drawTm(k)})}
function drawTm(k){const box=$("#tb-"+k);box.innerHTML="";tmFiles[k].forEach((f,i)=>{const im=document.createElement("img");im.src=URL.createObjectURL(f);im.alt="";im.title="×";im.style.cursor="pointer";im.onclick=()=>{tmFiles[k].splice(i,1);drawTm(k)};box.append(im)})}
function tmShow(k,t){const box=$("#tmMsg");box.hidden=!t;box.className="msg "+k;box.textContent=t||""}
function tmErr(){const v=id=>$(id).value.trim();return !v("#t-title")||!v("#t-commune")||v("#t-text").length<20||!tmFiles.after.length||!$("#t-consent").checked}
$("#tmForm").addEventListener("submit",e=>{e.preventDefault();if(tmErr()){tmShow("err",m("e_tm"));return}if(!user||!profile){tmShow("info",m("need_login"));openAuth(submitTemo);return}submitTemo()});
async function submitTemo(){
  if(tmErr()){tmShow("err",m("e_tm"));return}
  const v=id=>$(id).value.trim();const b=$("#tmSend");b.disabled=true;
  try{tmShow("info",m("tm_photos"));
    const before=await uploadFiles(tmFiles.before),after=await uploadFiles(tmFiles.after);const role=$("#t-role").value;
    const {error}=await sbc.from("temoignages").insert({author_id:user.id,role,first_name:v("#t-first").slice(0,40),title:v("#t-title"),commune:v("#t-commune"),trade:$("#t-trade").value,company:v("#t-company")||null,rating:role==="client"?Number($("#t-rating").value):null,body:v("#t-text"),before,after});
    if(error)throw error;
    $("#tmForm").reset();tmFiles={before:[],after:[]};drawTm("before");drawTm("after");applyLang();tmShow("ok",m("tm_ok"));loadTemo();
  }catch(x){console.error(x);tmShow("err",m("e_save"))}
  b.disabled=false;
}
$("#tmPend").addEventListener("click",async e=>{
  const p=e.target.closest("[data-tpub]"),rf=e.target.closest("[data-tref]");if(!p&&!rf)return;(p||rf).disabled=true;
  const id=(p||rf).dataset.tpub||(p||rf).dataset.tref;
  const {error}=await sbc.from("temoignages").update(p?{status:"published",published_at:new Date().toISOString()}:{status:"refused"}).eq("id",id);
  if(error){console.error(error);(p||rf).disabled=false;return}loadTemo();
});

/* ===== Espace gestionnaire ===== */
async function loadAdmin(){
  if(!isAdmin){admAnn=[];admUnl=[];return}
  const [a,u]=await Promise.all([sbc.from("annonces").select("*").order("created_at",{ascending:false}).limit(500),sbc.from("unlocks").select("*").order("created_at",{ascending:false}).limit(2000)]);
  admAnn=a.data||[];admUnl=u.data||[];
  const ids=[...new Set(admUnl.map(x=>x.pro_id).concat(admAnn.map(x=>x.client_id)))].filter(id=>!admProf[id]);
  if(ids.length){const {data:ps}=await sbc.from("profiles").select("*").in("id",ids);for(const p of ps||[])admProf[p.id]=p}
  renderAdmin();
}
function renderAdmin(){
  if(!isAdmin||!sbc)return;
  const items=admAnn;const st=it=>it.status||"new";
  const sold=admUnl.length,sum=admUnl.reduce((s,u)=>s+(u.amount_cents||0),0)/100;
  $("#kpis").innerHTML=`<div><b>${items.length}</b><span>${esc(m("tot"))}</span></div>`+STAT.slice(0,4).map(s=>`<div style="border-color:${s[3]}"><b>${items.filter(i=>st(i)===s[0]).length}</b><span>${esc(L==="nl"?s[2]:s[1])}</span></div>`).join("")+`<div><b>${sold}</b><span>${esc(m("k_sold"))}</span></div><div style="border-color:var(--ok)"><b>${esc(money(sum))}</b><span>${esc(m("k_bill"))}</span></div>`;
  $("#pend").innerHTML=admUnl.length?`<div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left">Date</th><th style="text-align:left">${esc(m("rp"))}</th><th style="text-align:left">${esc(T[L].l_title||T.fr.l_title)}</th><th style="text-align:right">€</th></tr></thead><tbody>${admUnl.slice(0,10).map(u=>{const a=items.find(i=>i.id===u.annonce_id);const p=admProf[u.pro_id]||{};return `<tr><td>${esc(fmtTime(u.created_at))}</td><td>${esc(p.company||p.full_name||"?")}</td><td>${esc(a?a.title:"")}</td><td style="text-align:right">${esc(money(u.amount_cents/100))}</td></tr>`}).join("")}</tbody></table></div>`:empty(m("sold_empty"));
  $("#filters").innerHTML=[["all",m("all")],...STAT.map(s=>[s[0],L==="nl"?s[2]:s[1]])].map(([k,n])=>`<button type="button" data-f="${k}" class="${fStat===k?"on":""}">${esc(n)}</button>`).join("");
  const fv=$("#ftrade").value,q=$("#q").value.trim().toLowerCase();
  const list=items.filter(i=>(fStat==="all"||st(i)===fStat)&&(!fv||(i.trades||[]).includes(fv))&&(!q||[i.title,i.description,i.commune,i.cp,i.contact_name,i.contact_email,i.contact_phone,i.trad&&i.trad.title].join(" ").toLowerCase().includes(q)));
  const box=$("#adm");
  if(!items.length){box.innerHTML=empty(m("adm_empty"));return}
  if(!list.length){box.innerHTML=`<div class="empty"><p>${esc(m("none_f"))}</p></div>`;return}
  const fa=document.activeElement;if(fa&&fa.closest&&fa.closest("#adm [data-item]")&&/INPUT|TEXTAREA|SELECT/.test(fa.tagName))return;
  box.innerHTML=list.map(it=>{
    const t=textOf(it,showOrig[it.id]);const ul=admUnl.filter(u=>u.annonce_id===it.id);
    const rows=ul.map(u=>{const p=admProf[u.pro_id]||{};return {label:p.company||p.full_name||"?",phone:p.phone||"",amount:u.devis_amount||0,vis:u}});
    return `<article class="card ann" data-item="${esc(it.id)}">
    <div class="row" style="justify-content:space-between"><h3>${esc(t.title)}</h3>${statusPill(it.status)}</div>
    <div class="meta"><span>${esc(m("created"))} ${esc(fmtDate(it.created_at))}</span></div>${metaHtml(it)}
    <p class="desc">${esc(t.desc)}</p>
    <div class="row trad">${t.tr?`${esc(m("tr_auto"))} ${esc(m(it.lang==="nl"?"from_nl":"from_fr"))} · <button class="linkbtn" data-orig="${esc(it.id)}">${esc(m("see_orig"))}</button>`:(it.trad&&it.trad.lang===L&&showOrig[it.id]?`<button class="linkbtn" data-orig="${esc(it.id)}">${esc(m("see_tr"))}</button>`:(it.lang!==L&&!it.trad&&cfg.ai?`<button class="linkbtn" data-tr="${esc(it.id)}">${esc(m("translate"))}</button>`:""))}</div>
    ${vizHtml(it.viz)}${photosHtml(it.photos)}
    ${contactBlock({name:it.contact_name,phone:it.contact_phone,email:it.contact_email,pref:it.contact_pref})}
    <div class="admin-grid">
      <label class="f"><span>${esc(m("status"))}</span><select data-k="status">${STAT.map(s=>`<option value="${s[0]}" ${st(it)===s[0]?"selected":""}>${esc(L==="nl"?s[2]:s[1])}</option>`).join("")}</select></label>
      <label class="f"><span>${esc(m("qualif"))}</span><select data-k="qualif">${QUAL.map(a=>`<option value="${a[0]}" ${(it.qualif||"todo")===a[0]?"selected":""}>${esc(L==="nl"?a[2]:a[1])}</option>`).join("")}</select></label>
      <label class="f"><span>${esc(m("price_l"))}</span><input type="number" data-k="price" min="20" max="40" step="1" value="${esc(it.price||30)}"></label>
      <label class="f" style="grid-column:1/-1"><span>${esc(m("note"))}</span><textarea data-k="note" style="min-height:80px">${esc(it.note||"")}</textarea></label>
    </div>
    <div class="row">${it.published?`<span class="st" style="background:var(--ok)">${esc(m("vitrine"))} · ${esc(it.price)} €</span>${slotsHtml(ul.length)}<button class="btn ghost sm" data-unpub="${esc(it.id)}">${esc(m(admArm===it.id?"unpub_sure":"unpub"))}</button>`:`<button class="btn sm" data-pub="${esc(it.id)}">${esc(m("publish"))}</button><span class="note">${esc(m("priv"))}</span>`}</div>
    ${rows.length?`<div class="contact"><b>${esc(m("granted_l"))}</b>${rows.map(r=>`<span>${esc(r.label)}${r.phone?" – "+esc(r.phone):""}${r.vis.visit_status?" · "+esc(visText(r.vis)):""}${r.amount?" · "+esc(money(r.amount))+" €":" · "+esc(m("no_devis"))}</span>`).join("")}</div>${devisBars(rows)}`:""}
    <div class="row"><button class="btn sm" data-save="${esc(it.id)}">${esc(m("save"))}</button><button class="btn ghost sm" type="button" data-msg="${esc(it.client_id)}" data-role="client" data-name="${esc(it.contact_name||"")}">${esc(m("write_c"))}</button><span class="trad" data-ok></span></div>
  </article>`}).join("");
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){fStat=b.dataset.f;renderAdmin()}});
$("#q").addEventListener("input",renderAdmin);$("#ftrade").addEventListener("change",renderAdmin);
$("#adm").addEventListener("click",async e=>{
  const o=e.target.closest("[data-orig]");if(o){showOrig[o.dataset.orig]=!showOrig[o.dataset.orig];o.blur();renderAdmin();return}
  const card=e.target.closest("[data-item]");if(!card)return;const id=card.dataset.item;const ok=card.querySelector("[data-ok]");const get=k=>card.querySelector(`[data-k="${k}"]`).value;
  const it=admAnn.find(i=>i.id===id);
  const upd=async(fields,btn)=>{if(btn)btn.disabled=true;const {error}=await sbc.from("annonces").update(fields).eq("id",id);if(btn)btn.disabled=false;if(error){console.error(error);ok.textContent=m("e_save");return false}document.activeElement&&document.activeElement.blur();await loadAdmin();return true};
  const tr=e.target.closest("[data-tr]");
  if(tr){tr.disabled=true;tr.textContent=m("translating");try{const r=await api("ai",{mode:"translate",title:it.title,desc:it.description,to:it.lang==="fr"?"nl":"fr"});await upd({trad:{lang:it.lang==="fr"?"nl":"fr",title:r.title,desc:r.desc}})}catch(x){tr.textContent=m("tr_fail")}return}
  const s=e.target.closest("[data-save]");
  if(s){if(await upd({status:get("status"),qualif:get("qualif"),price:clampPrice2(get("price")),note:get("note").trim()||null},s))ok.textContent="✓ "+m("saved");return}
  const p=e.target.closest("[data-pub]");
  if(p){if(get("qualif")!=="ok"){ok.textContent=m("need_ok");return}
    await upd({qualif:"ok",price:clampPrice2(get("price")),published:true,published_at:new Date().toISOString(),status:it.status==="new"?"review":it.status},p);return}
  const u=e.target.closest("[data-unpub]");
  if(u){if(admArm!==id){admArm=id;renderAdmin();return}admArm=null;await upd({published:false},u);return}
});

/* ===== Navigation, retour de paiement, démarrage ===== */
function route(){
  const h=location.hash.slice(1);
  if(h==="cgu"||h==="confidentialite"){const d=document.getElementById(h);if(d){d.open=true;d.scrollIntoView()}}
  document.querySelectorAll(".top nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
  if(h==="messages")renderConv();
}
addEventListener("hashchange",route);
function handleReturn(){
  const q=new URLSearchParams(location.search);
  if(!q.has("paid")&&!q.has("cancel"))return;
  const g=$("#proGate");const paid=q.has("paid");
  history.replaceState(null,"",location.pathname+location.hash);
  const note=document.createElement("p");note.className="msg "+(paid?"ok":"info");note.textContent=m(paid?"paid_ok":"paid_cancel");
  $("#pro .wrap").insertBefore(note,g);
  if(paid){let n=0;const it=setInterval(()=>{loadPro();if(++n>=6)clearInterval(it)},3000)}
  setTimeout(()=>{$("#pro").scrollIntoView()},300);
}
async function boot(){
  applyLang();route();
  try{
    const r=await fetch("/api/config");cfg=await r.json();
    if(!cfg.supabaseUrl||!cfg.anonKey)throw new Error("config");
    sbc=window.supabase.createClient(cfg.supabaseUrl,cfg.anonKey,{auth:{persistSession:true,autoRefreshToken:true}});
  }catch(e){console.error(e);say("err",m("e_cfg"));return}
  const {data}=await sbc.auth.getSession();
  await setSession(data.session);
  sbc.auth.onAuthStateChange((ev,s)=>{const id=s&&s.user?s.user.id:null;if(id!==(user?user.id:null)){setSession(s)}else session=s});
  try{sbc.channel("msgs").on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},()=>loadMsgs()).subscribe()}catch(e){}
  applyLang();handleReturn();
}
boot();
})();
