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
    all: "Campagne Complete", crm: "Suivi Commandes (CRM)",
    strat: "Strategie Marketing", ads: "Publicites & WhatsApp",
    vid: "Scripts Reels & TikTok", plan: "Plan Contenu 30 Jours",
    calc: "Calculateur Marge COD", mt: "Tableau de Bord Marketing & E-Commerce",
    ms: "Generez vos campagnes IA et suivez vos livraisons COD.",
    ct: "Suivi des Commandes & Livraisons", csv: "Exporter Excel (CSV)",
    cn: "Nom du Client :", ctel: "Telephone / WhatsApp :", cv: "Ville :",
    cp: "Produit :", cpx: "Prix TTC (DH) :", cst: "Statut :",
    add: "+ Ajouter la commande au suivi", ft: "1. Details du Produit & de l'Offre",
    pn: "Nom du produit :", ppx: "Prix de vente (DH) :", pdm: "Dimensions / Details :",
    pmk: "Marche Cible :", ppl: "Plateforme :", plg: "Langue de l'Annonce :",
    pco: "Cout d'achat produit (DH) :", pcp: "Cout pub / commande CPA (DH) :",
    pds: "Avantages cles :", gen: "Generer le Plan Marketing & Vente Complet",
    rt: "Resultats & Scripts Generes", cpb: "Copier"
  },
  ar: {
    dir: "rtl", sub: "\u0627\u0644\u062a\u0633\u0648\u064a\u0642 \u0648\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a COD",
    all: "\u0627\u0644\u062d\u0645\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642\u064a\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629", crm: "\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0648\u0627\u0644\u0632\u0628\u0646\u0627\u0621",
    strat: "\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642", ads: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062a \u0648\u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062a\u0633\u0627\u0628",
    vid: "\u0633\u064a\u0646\u0627\u0631\u064a\u0648 \u0631\u064a\u0644\u0632 \u0648\u062a\u064a\u0643 \u062a\u0648\u0643", plan: "\u062e\u0637\u0629 \u0627\u0644\u0645\u062d\u062a\u0648\u0649 30 \u064a\u0648\u0645",
    calc: "\u062d\u0627\u0633\u0628\u0629 \u0627\u0644\u0623\u0631\u0628\u0627\u062d \u0627\u0644\u0635\u0627\u0641\u064a\u0629", mt: "\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645 \u0644\u0644\u062a\u0633\u0648\u064a\u0642 \u0648\u0627\u0644\u062a\u062c\u0627\u0631\u0629",
    ms: "\u0623\u0646\u0634\u0626 \u062d\u0645\u0644\u0627\u062a\u0643 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u064a\u0629 \u0648\u062a\u0627\u0628\u0639 \u0645\u0628\u064a\u0639\u0627\u062a\u0643 \u0628\u0627\u0644\u0645\u063a\u0631\u0628.",
    ct: "\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0648\u0627\u0644\u062a\u0648\u0635\u064a\u0644", csv: "\u062a\u062d\u0645\u064a\u0644 \u0645\u0644\u0641 \u0625\u0643\u0633\u0644 (CSV)",
    cn: "\u0627\u0633\u0645 \u0627\u0644\u0632\u0628\u0648\u0646 :", ctel: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0627\u0628 :", cv: "\u0627\u0644\u0645\u062f\u064a\u0646\u0629 :",
    cp: "\u0627\u0644\u0645\u0646\u062a\u062c :", cpx: "\u062b\u0645\u0646 \u0627\u0644\u0628\u064a\u0639 (DH) :", cst: "\u062d\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 :",
    add: "+ \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0637\u0644\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629", ft: "1. \u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0645\u0646\u062a\u062c \u0648\u0627\u0644\u0639\u0631\u0636",
    pn: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c :", ppx: "\u062b\u0645\u0646 \u0627\u0644\u0628\u064a\u0639 (DH) :", pdm: "\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062a \u0648\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a :",
    pmk: "\u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0633\u062a\u0647\u062f\u0641 :", ppl: "\u0645\u0646\u0635\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 :", plg: "\u0644\u063a\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 :",
    pco: "\u062a\u0643\u0644\u0641\u0629 \u0634\u0631\u0627\u0621 \u0627\u0644\u0645\u0646\u062a\u062c :", pcp: "\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 (CPA) :",
    pds: "\u0645\u0645\u064a\u0632\u0627\u062a \u0627\u0644\u0645\u0646\u062a\u062c :", gen: "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062e\u0637\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642\u064a\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629",
    rt: "\u0627\u0644\u0646\u062a\u0627\u0626\u062c \u0648\u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u062c\u0627\u0647\u0632\u0629", cpb: "\u0646\u0633\u062e \u0627\u0644\u0646\u0635"
  }
};

function setLang(l) {
  uiLang = l;
  var t = T[l];
  var hTag = document.getElementById("htmlTag");
  if (hTag) hTag.setAttribute("dir", t.dir);
  document.getElementById("btn-fr").className = (l === "fr") ? "lbtn active" : "lbtn";
  document.getElementById("btn-ar").className = (l === "ar") ? "lbtn active" : "lbtn";
  document.getElementById("p-lng").value = (l === "ar") ? "darija" : "fr";
  var ids = ["sub-brand","n-all","n-crm","n-strat","n-ads","n-vid","n-plan","n-calc","main-title","main-sub","crm-title","btn-csv","l-cnom","l-ctel","l-cvil","l-cprd","l-cpx","l-cst","btn-add","form-title","l-pnom","l-ppx","l-pdim","l-pmkt","l-pplt","l-plng","l-pcost","l-pcpa","l-pdesc","btn-gen","res-title"];
  var keys = ["sub","all","crm","strat","ads","vid","plan","calc","mt","ms","ct","csv","cn","ctel","cv","cp","cpx","cst","add","ft","pn","ppx","pdm","pmk","ppl","plg","pco","pcp","pds","gen","rt"];
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el) el.textContent = t[keys[i]];
  }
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
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0637\u0644\u0628\u0627\u062a" : "Commandes") + '</small><br><strong>' + tot + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u062a\u0645 \u0627\u0644\u062a\u0648\u0635\u064a\u0644" : "Livrees") + '</small><br><strong style="color:#006233">' + liv + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0645\u062f\u0627\u062e\u064a\u0644" : "Encaisse") + '</small><br><strong>' + ca + ' DH</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0631\u0628\u062d \u0627\u0644\u0635\u0627\u0641\u064a" : "Benefice Net") + '</small><br><strong style="color:' + (ben >= 0 ? "#006233" : "#dc2626") + '">' + ben + ' DH</strong></div>';
  var h = "";
  for (var j = 0; j < ords.length; j++) {
    var o = ords[j];
    h += '<div class="out" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap">' +
      '<span><strong>' + o.nom + '</strong> (' + o.vil + ' - ' + o.tel + ') : ' + o.prd + ' = <strong>' + o.px + ' DH</strong></span>' +
      '<div>' +
      '<select onchange="upd(' + j + ',this.value)" style="width:auto;margin:0;padding:4px">' +
      '<option value="liv"' + (o.st === "liv" ? " selected" : "") + '>Livre</option>' +
      '<option value="conf"' + (o.st === "conf" ? " selected" : "") + '>Confirme</option>' +
      '<option value="att"' + (o.st === "att" ? " selected" : "") + '>A confirmer</option>' +
      '<option value="ret"' + (o.st === "ret" ? " selected" : "") + '>Retour</option>' +
      '</select> ' +
      '<button type="button" class="mini" style="background:#006233;margin:0" onclick="wa(' + j + ')">WhatsApp</button> ' +
      '<button type="button" class="mini" style="background:#dc2626;margin:0" onclick="del(' + j + ')">X</button>' +
      '</div></div>';
  }
  document.getElementById("ord-list").innerHTML = h;
}

function upd(i, v) { ords[i].st = v; localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function del(i) { ords.splice(i, 1); localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function wa(i) {
  var o = ords[i];
  cpTxt("Salam " + o.nom + ", choukran 3la talabkom (" + o.prd + " - " + o.px + " DH). Tawssil l " + o.vil + " khilal 24/48h. Wach n2akdo?");
}
function expCsv() {
  var c = "Client,Tel,Ville,Produit,Prix,Statut\n";
