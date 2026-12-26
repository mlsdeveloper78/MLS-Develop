/* Simulateur de prix. Tarifs HTVA, fourniture et pose comprises : [bas, haut] en euros par m², puis minimum [bas, haut].
   Pour changer un prix, modifier uniquement les nombres de la table P. */
(function(){"use strict";
const P=[
 {id:"sdb",trade:"renovation",fr:"Salle de bain",nl:"Badkamer",m:["Surface de la salle de bain (m²)","Oppervlakte van de badkamer (m²)"],def:6,max:40,o:[
  ["Simple et fonctionnelle","Eenvoudig en functioneel",1200,1700,6000,8500],
  ["Rénovation complète standard","Volledige renovatie, standaard",1700,2500,8500,12500],
  ["Haut de gamme","Luxe afwerking",2500,3500,12500,17500]]},
 {id:"renov",trade:"renovation",fr:"Appartement ou maison",nl:"Appartement of huis",m:["Surface habitable (m²)","Bewoonbare oppervlakte (m²)"],def:80,max:600,o:[
  ["Rafraîchissement : peinture et sols","Opfrissing: schilderwerk en vloeren",300,600,0,0],
  ["Rénovation moyenne : cuisine, salle de bain, électricité","Gemiddelde renovatie: keuken, badkamer, elektriciteit",800,1400,0,0],
  ["Tout refaire, techniques comprises","Alles vernieuwen, inclusief technieken",1400,2200,0,0]]},
 {id:"toit",trade:"toiture",fr:"Toiture",nl:"Dak",m:["Surface du toit (m²)","Dakoppervlakte (m²)"],def:80,max:600,o:[
  ["Toit en pente : nouvelle couverture","Hellend dak: nieuwe dakbedekking",120,210,3000,5000],
  ["Toit en pente : couverture et isolation","Hellend dak: dakbedekking en isolatie",200,300,5000,7500],
  ["Toit plat : étanchéité seule","Plat dak: enkel waterdichting",80,150,1500,2500],
  ["Toit plat : étanchéité et isolation","Plat dak: waterdichting en isolatie",130,210,2500,4000]]},
 {id:"facade",trade:"facade",fr:"Façade",nl:"Gevel",m:["Surface de la façade (m²)","Geveloppervlakte (m²)"],def:60,max:600,o:[
  ["Crépi seul","Enkel crepi",50,110,2500,4000],
  ["Isolation et crépi","Isolatie en crepi",110,190,4500,7000]]},
 {id:"elec",trade:"electricite",fr:"Électricité",nl:"Elektriciteit",m:["Surface habitable (m²)","Bewoonbare oppervlakte (m²)"],def:80,max:600,o:[
  ["Mise en conformité","In orde brengen voor keuring",15,35,1000,2500],
  ["Installation entièrement refaite","Volledig nieuwe installatie",80,150,3500,5500]]},
 {id:"sols",trade:"sols",fr:"Sols et carrelage",nl:"Vloeren en tegels",m:["Surface à poser (m²)","Te plaatsen oppervlakte (m²)"],def:30,max:600,o:[
  ["Stratifié ou vinyle","Laminaat of vinyl",35,65,500,900],
  ["Carrelage","Tegels",60,125,800,1500],
  ["Parquet en bois","Houten parket",75,140,900,1600]]},
 {id:"murs",trade:"plafonnage",fr:"Plafonnage et gyproc",nl:"Pleisterwerk en gyproc",m:["Surface de murs ou plafonds (m²)","Oppervlakte van muren of plafonds (m²)"],def:50,max:1500,o:[
  ["Plafonnage des murs","Muren bepleisteren",20,45,600,1200],
  ["Faux plafond en gyproc","Verlaagd plafond in gyproc",40,75,800,1500,"fauxplafonds"],
  ["Cloison en gyproc","Scheidingswand in gyproc",35,65,700,1300]]},
 {id:"peinture",trade:"peinture",fr:"Peinture",nl:"Schilderwerk",m:["Surface de murs et plafonds (m²)","Oppervlakte van muren en plafonds (m²)"],def:100,max:2000,o:[
  ["Murs en bon état","Muren in goede staat",15,28,500,900],
  ["Murs abîmés, à réparer d'abord","Beschadigde muren, eerst te herstellen",25,45,800,1400]]}
];
const S={
fr:{h:"Combien coûteront vos travaux ?",lead:"Choisissez votre projet et voyez tout de suite une fourchette de prix. Sans inscription.",q1:"Votre projet",q2:"Ce que vous voulez faire",old:"Le logement a plus de 10 ans (TVA 6 %)",out:"Prix estimé, TVA {v} % comprise",ht:"Soit {a} à {b} hors TVA, fourniture et pose comprises.",bad:"Indiquez une surface entre 1 et {n} m².",go:"Recevoir mes devis gratuits",call:"Appeler le 0465 40 50 51",note:"Estimation indicative basée sur les prix du marché belge, sans valeur de devis. Le prix final dépend de l'état des lieux et des matériaux choisis : il est fixé par l'entrepreneur après une visite. Le taux de 6 % s'applique sous conditions.",ok:"Votre projet est déjà rempli. Ajoutez votre commune et vos coordonnées, et on vous rappelle.",t:"{p} : {o}",d:"{p} : {o}. Surface : {s} m². Estimation vue sur le simulateur : {a} à {b}, TVA {v} % comprise.",nav:"Prix",to:"à",cta:"Calculer mon prix"},
nl:{h:"Hoeveel kosten uw werken?",lead:"Kies uw project en zie meteen een prijsvork. Zonder inschrijving.",q1:"Uw project",q2:"Wat u wilt laten doen",old:"De woning is ouder dan 10 jaar (6 % btw)",out:"Geschatte prijs, {v} % btw inbegrepen",ht:"Dat is {a} tot {b} exclusief btw, materiaal en plaatsing inbegrepen.",bad:"Vul een oppervlakte in tussen 1 en {n} m².",go:"Mijn gratis offertes ontvangen",call:"Bel 0465 40 50 51",note:"Indicatieve schatting op basis van Belgische marktprijzen, dit is geen offerte. De uiteindelijke prijs hangt af van de staat van de woning en de gekozen materialen: de aannemer bepaalt die na een bezoek. Het tarief van 6 % geldt onder voorwaarden.",ok:"Uw project is al ingevuld. Voeg uw gemeente en gegevens toe, en wij bellen u terug.",t:"{p}: {o}",d:"{p}: {o}. Oppervlakte: {s} m². Schatting van de simulator: {a} tot {b}, {v} % btw inbegrepen.",nav:"Prijzen",to:"tot",cta:"Mijn prijs berekenen"}};
const $=s=>document.querySelector(s),fill=(t,o)=>t.replace(/\{(\w)\}/g,(x,k)=>o[k]);
let cur=0,opt=1,sizes={},last=null;
const nl=()=>document.documentElement.lang==="nl",tx=()=>nl()?S.nl:S.fr;
const eur=n=>nl()?"€ "+n.toLocaleString("nl-BE"):n.toLocaleString("fr-BE")+" €";
const round=n=>{const k=n<2000?50:n<20000?100:n<100000?500:1000;return Math.round(n/k)*k};
const name=p=>nl()?p.nl:p.fr,oname=o=>nl()?o[1]:o[0];
function radios(box,group,items,sel){box.innerHTML="";items.forEach((t,i)=>{const l=document.createElement("label"),r=document.createElement("input"),s=document.createElement("span");r.type="radio";r.name=group;r.value=i;r.checked=i===sel;s.textContent=t;l.append(r,s);box.append(l)})}
function texts(){const t=tx();document.querySelectorAll("[data-px]").forEach(e=>{e.textContent=t[e.dataset.px]});radios($("#px-proj"),"px-p",P.map(name),cur);opts()}
function opts(){const p=P[cur];radios($("#px-opt"),"px-o",p.o.map(oname),opt);$("#px-ml").textContent=p.m[nl()?1:0];$("#px-m2").value=sizes[p.id]??p.def;$("#px-m2").max=p.max;calc()}
function calc(){
  const t=tx(),p=P[cur],o=p.o[opt],s=Number(String($("#px-m2").value).replace(",",".")),ok=s>=1&&s<=p.max;
  $("#px-err").hidden=ok;$("#px-res").hidden=!ok;$("#px-go").disabled=!ok;last=null;
  if(!ok){$("#px-err").textContent=fill(t.bad,{n:p.max});return}
  const v=$("#px-old").checked?6:21,a=Math.max(o[2]*s,o[4]),b=Math.max(o[3]*s,o[5]),k=1+v/100;
  last={p,o,s,v,a:round(a*k),b:round(b*k)};
  $("#px-lab").textContent=fill(t.out,{v});
  $("#px-num").textContent=`${eur(last.a)} ${t.to} ${eur(last.b)}`;
  $("#px-ht").textContent=fill(t.ht,{a:eur(round(a)),b:eur(round(b))});
}
$("#px-proj").addEventListener("change",e=>{cur=Number(e.target.value);opt=P[cur].o.length>2&&P[cur].id!=="toit"?1:0;opts()});
$("#px-opt").addEventListener("change",e=>{opt=Number(e.target.value);calc()});
$("#px-m2").addEventListener("input",()=>{sizes[P[cur].id]=$("#px-m2").value;calc()});
$("#px-old").addEventListener("change",calc);
$("#px-go").addEventListener("click",()=>{
  if(!last)return;const t=tx(),{p,o,s,v,a,b}=last,trade=o[6]||p.trade,mid=(a+b)/2;
  document.querySelectorAll("#f-trades input").forEach(i=>{i.checked=i.value===trade});
  $("#f-title").value=fill(t.t,{p:name(p),o:oname(o)}).slice(0,90);
  $("#f-desc").value=fill(t.d,{p:name(p),o:oname(o),s:s.toLocaleString(nl()?"nl-BE":"fr-BE"),a:eur(a),b:eur(b),v});
  $("#f-budget").value=mid<2000?"lt2":mid<5000?"2-5":mid<15000?"5-15":mid<50000?"15-50":"gt50";
  const g=$("#px-ok");g.hidden=false;
  $("#publier").scrollIntoView({block:"start"});$("#f-commune").focus({preventScroll:true});
});
new MutationObserver(texts).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
opt=1;texts();
})();
