var uiLang = "fr";
var tab = "all";
var ords = JSON.parse(localStorage.getItem("mk3") || "[]");
if (!ords.length) {
  ords = [
    { nom: "Salma Bennani", tel: "0661234567", vil: "Casablanca", prd: "Tapis Berbere Luxe", px: 499, st: "liv" },
    { nom: "Mehdi Alaoui", tel: "0662987654", vil: "Marrakech", prd: "Couvre-lit Velours", px: 399, st: "conf" }
  ];
  localStorage.setItem("mk3", JSON.stringify(ords));
}

var T = {
  fr: {
    dir: "ltr", sub: "Marketing & Suivi COD",
    all: "⌂ Campagne Complète", crm: "📦 Suivi Commandes (CRM)",
    strat: "✦ Stratégie Marketing", ads: "▣ Publicités & WhatsApp",
    vid: "▷ Scripts Reels & TikTok", plan: "◉ Plan Contenu 30 Jours",
    calc: "▤ Calculateur Marge COD", mt: "Tableau de Bord Marketing & E-Commerce",
    ms: "Générez vos campagnes IA et suivez vos livraisons COD.",
    ct: "📦 Suivi des Commandes & Livraisons", csv: "📊 Exporter Excel (CSV)",
    cn: "Nom du Client :", ctel: "Téléphone / WhatsApp :", cv: "Ville :",
    cp: "Produit :", cpx: "Prix TTC (DH) :", cst: "Statut :",
    add: "+ Ajouter la commande au suivi", ft: "1. Détails du Produit & de l'Offre",
    pn: "Nom du produit :", ppx: "Prix de vente (DH) :", pdm: "Dimensions / Détails :",
    pmk: "Marché Cible :", ppl: "Plateforme :", plg: "Langue de l'Annonce :",
    pco: "Coût d'achat produit (DH) :", pcp: "Coût pub / commande CPA (DH) :",
    pds: "Avantages clés :", gen: "✦ Générer le Plan Marketing & Vente Complet",
    rt: "Résultats & Scripts Générés", cpb: "📋 Copier"
  },
  ar: {
    dir: "rtl", sub: "التسويق ومتابعة الطلبات COD",
    all: "⌂ الحملة التسويقية الكاملة", crm: "📦 متابعة الطلبات والزبناء",
    strat: "✦ استراتيجية التسويق", ads: "▣ الإعلانات ورسائل واتساب",
    vid: "▷ سيناريو فيديو ريلز وتيك توك", plan: "◉ خطة المحتوى 30 يوم",
    calc: "▤ حاسبة الأرباح الصافية", mt: "لوحة التحكم للتسويق والتجارة الإلكترونية",
    ms: "أنشئ حملاتك الإعلانية بالذكاء الاصطناعي وتابع مبيعاتك بالمغرب.",
    ct: "📦 متابعة الطلبات والتوصيل", csv: "📊 تحميل ملف إكسل (CSV)",
    cn: "اسم الزبون :", ctel: "رقم الهاتف / واتساب :", cv: "المدينة :",
    cp: "المنتج :", cpx: "ثمن البيع (درهم) :", cst: "حالة الطلب :",
    add: "+ إضافة الطلب إلى المتابعة", ft: "1. تفاصيل المنتج والعرض",
    pn: "اسم المنتج :", ppx: "ثمن البيع (درهم) :", pdm: "المقاسات والمواصفات :",
    pmk: "السوق المستهدف :", ppl: "منصة الإعلان :", plg: "لغة الإعلان :",
    pco: "تكلفة شراء المنتج (درهم) :", pcp: "تكلفة الإعلان للطلب (درهم) :",
    pds: "مميزات المنتج :", gen: "✦ إنشاء الخطة التسويقية الكاملة",
    rt: "النتائج والنصوص الجاهزة", cpb: "📋 نسخ النص"
  }
};

function setLang(l) {
  uiLang = l;
  var t = T[l];
  document.getElementById("htmlTag").setAttribute("dir", t.dir);
  document.getElementById("btn-fr").className = (l === "fr") ? "lbtn active" : "lbtn";
  document.getElementById("btn-ar").className = (l === "ar") ? "lbtn active" : "lbtn";
  document.getElementById("p-lng").value = (l === "ar") ? "darija" : "fr";
  document.getElementById("sub-brand").textContent = t.sub;
  document.getElementById("n-all").textContent = t.all;
  document.getElementById("n-crm").textContent = t.crm;
  document.getElementById("n-strat").textContent = t.strat;
  document.getElementById("n-ads").textContent = t.ads;
  document.getElementById("n-vid").textContent = t.vid;
  document.getElementById("n-plan").textContent = t.plan;
  document.getElementById("n-calc").textContent = t.calc;
  document.getElementById("main-title").textContent = t.mt;
  document.getElementById("main-sub").textContent = t.ms;
  document.getElementById("crm-title").textContent = t.ct;
  document.getElementById("btn-csv").textContent = t.csv;
  document.getElementById("l-cnom").textContent = t.cn;
  document.getElementById("l-ctel").textContent = t.ctel;
  document.getElementById("l-cvil").textContent = t.cv;
  document.getElementById("l-cprd").textContent = t.cp;
  document.getElementById("l-cpx").textContent = t.cpx;
  document.getElementById("l-cst").textContent = t.cst;
  document.getElementById("btn-add").textContent = t.add;
  document.getElementById("form-title").textContent = t.ft;
  document.getElementById("l-pnom").textContent = t.pn;
  document.getElementById("l-ppx").textContent = t.ppx;
  document.getElementById("l-pdim").textContent = t.pdm;
  document.getElementById("l-pmkt").textContent = t.pmk;
  document.getElementById("l-pplt").textContent = t.ppl;
  document.getElementById("l-plng").textContent = t.plg;
  document.getElementById("l-pcost").textContent = t.pco;
  document.getElementById("l-pcpa").textContent = t.pcp;
  document.getElementById("l-pdesc").textContent = t.pds;
  document.getElementById("btn-gen").textContent = t.gen;
  document.getElementById("res-title").textContent = t.rt;
  if (tab === "crm") showOrds(); else run();
}

function setTab(b) {
  var bs = document.querySelectorAll(".nb");
  for (var i = 0; i < bs.length; i++) bs[i].classList.remove("active");
  b.classList.add("active");
  tab = b.getAttribute("data-t");
  document.getElementById("box-crm").style.display = (tab === "crm") ? "block" : "none";
  document.getElementById("box-form").style.display = (tab === "crm") ? "none" : "block";
  document.getElementById("box-res").style.display = (tab === "crm") ? "none" : "block";
  if (tab === "crm") showOrds(); else run();
}

function addOrd() {
  var n = document.getElementById("c-nom").value.trim();
  if (!n) return;
  ords.unshift({
    nom: n,
    tel: document.getElementById("c-tel").value || "0600000000",
    vil: document.getElementById("c-vil").value,
    prd: document.getElementById("c-prd").value,
    px: +document.getElementById("c-px").value || 0,
    st: document.getElementById("c-st").value
  });
  localStorage.setItem("mk3", JSON.stringify(ords));
  document.getElementById("c-nom").value = "";
  showOrds();
}

function showOrds() {
  var tot = ords.length, liv = 0, ca = 0;
  var co = +document.getElementById("p-cost").value || 210;
  var cp = +document.getElementById("p-cpa").value || 65;
  for (var i = 0; i < ords.length; i++) {
    if (ords[i].st === "liv") { liv++; ca += ords[i].px; }
  }
  var ben = ca - (liv * (co + 35)) - (tot * cp);
  var isAr = (uiLang === "ar");
  document.getElementById("kpis").innerHTML =
    '<div class="kpi"><small>' + (isAr ? "الطلبات" : "Commandes") + '</small><br><strong>' + tot + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "تم التوصيل" : "Livrées") + '</small><br><strong style="color:#006233">' + liv + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "المداخيل" : "Encaissé") + '</small><br><strong>' + ca + ' DH</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "الربح الصافي" : "Bénéfice Net") + '</small><br><strong style="color:' + (ben >= 0 ? "#006233" : "#dc2626") + '">' + ben + ' DH</strong></div>';
  var h = "";
  for (var j = 0; j < ords.length; j++) {
    var o = ords[j];
    h += '<div class="out" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap">' +
      '<span><strong>' + o.nom + '</strong> (' + o.vil + ' • ' + o.tel + ') — ' + o.prd + ' : <strong>' + o.px + ' DH</strong></span>' +
      '<div>' +
      '<select onchange="upd(' + j + ',this.value)" style="width:auto;margin:0;padding:4px">' +
      '<option value="liv"' + (o.st === "liv" ? " selected" : "") + '>🚚 Livré</option>' +
      '<option value="conf"' + (o.st === "conf" ? " selected" : "") + '>✅ Confirmé</option>' +
      '<option value="att"' + (o.st === "att" ? " selected" : "") + '>⏳ À confirmer</option>' +
      '<option value="ret"' + (o.st === "ret" ? " selected" : "") + '>❌ Retour</option>' +
      '</select> ' +
      '<button type="button" class="mini" style="background:#006233;margin:0" onclick="wa(' + j + ')">💬 WhatsApp</button> ' +
      '<button type="button" class="mini" style="background:#dc2626;margin:0" onclick="del(' + j + ')">🗑️</button>' +
      '</div></div>';
  }
  document.getElementById("ord-list").innerHTML = h;
}

function upd(i, v) { ords[i].st = v; localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function del(i) { ords.splice(i, 1); localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function wa(i) {
  var o = ords[i];
  cpTxt("السلام عليكم " + o.nom + "، شكراً على طلبكم (" + o.prd + " - " + o.px + " درهم). التوصيل لـ " + o.vil + " خلال 24/48 ساعة. واش نأكدو الإرسال؟");
}
function expCsv() {
  var c = "Client,Tel,Ville,Produit,Prix,Statut\n";
  for (var i = 0; i < ords.length; i++) c += ords[i].nom + "," + ords[i].tel + "," + ords[i].vil + "," + ords[i].prd + "," + ords[i].px + "," + ords[i].st + "\n";
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([c], { type: "text/csv" }));
  a.download = "commandes_cod.csv";
  a.click();
}
function cpTxt(t) {
  if (navigator.clipboard) navigator.clipboard.writeText(t);
  alert(uiLang === "ar" ? "✅ تم النسخ بنجاح !" : "✅ Texte copié !");
}

function run() {
  var n = document.getElementById("p-nom").value || "Produit";
  var px = +document.getElementById("p-px").value || 499;
  var dm = document.getElementById("p-dim").value || "";
  var mk = document.getElementById("p-mkt").value;
  var pl = document.getElementById("p-plt").value;
  var lg = document.getElementById("p-lng").value;
  var co = +document.getElementById("p-cost").value || 210;
  var cp = +document.getElementById("p-cpa").value || 65;
  var ds = document.getElementById("p-desc").value || "";
  var old = Math.round(px * 1.35);
  var ben = px - co - cp - 35;
  var isAr = (uiLang === "ar");

  var f = "✨ Sublimez votre intérieur avec " + n + " (" + dm + ") !\n💎 " + ds + "\n🏷️ Offre Spéciale : " + px + " DH au lieu de " + old + " DH.\n🚚 Livraison GRATUITE (" + mk + ") + Paiement à la livraison (COD).";
  var d = "🔥 واش باغي تزيد لمسة فخمة لدارك؟\nاكتشف " + n + " (" + dm + ") — " + ds + "\n✅ الثمن : " + px + " درهم فقط عوض " + old + " درهم!\n🚚 التوصيل فابور (" + mk + ") والخلاص عند الاستلام (COD).";
