var uiLang = "fr", tab = "all";
var camBase64 = "", camMime = "image/jpeg";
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
    dir: "ltr", sub: "Marketing, Photo & COD", all: "Campagne Complete", cam: "Photo -> Marketing IA",
    crm: "Suivi Commandes (CRM)", strat: "Strategie Marketing", ads: "Publicites & WhatsApp",
    vid: "Scripts Reels & TikTok", plan: "Plan Contenu 30 Jours", calc: "Calculateur Marge COD",
    mt: "Tableau de Bord Marketing & E-Commerce", ms: "Generez vos campagnes par photo ou texte et suivez vos livraisons COD.",
    camt: "Scanner un Produit par Photo (Camera / Galerie)", camf: "1. Prendre une photo ou choisir une image :",
    camn: "2. Nom rapide du produit :", camp: "3. Prix de vente (DH) :", camk: "Cle API Gemini (Optionnel - Gratuit) :",
    camb: "Analyser la Photo & Creer Tout le Marketing", ct: "Suivi des Commandes & Livraisons",
    csv: "Exporter Excel (CSV)", cn: "Nom du Client :", ctel: "Telephone / WhatsApp :", cv: "Ville :",
    cp: "Produit :", cpx: "Prix TTC (DH) :", cst: "Statut :", add: "+ Ajouter la commande au suivi",
    ft: "1. Details du Produit & de l'Offre", pn: "Nom du produit :", ppx: "Prix de vente (DH) :",
    pdm: "Dimensions / Details :", pmk: "Marche Cible :", ppl: "Plateforme :", plg: "Langue de l'Annonce :",
    pco: "Cout d'achat produit (DH) :", pcp: "Cout pub / commande CPA (DH) :", pds: "Avantages cles :",
    gen: "Generer le Plan Marketing & Vente Complet", rt: "Resultats & Scripts Generes", cpb: "Copier"
  },
  ar: {
    dir: "rtl", sub: "\u0627\u0644\u062a\u0633\u0648\u064a\u0642 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0645\u062a\u0627\u0628\u0639\u0629 COD",
    all: "\u0627\u0644\u062d\u0645\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642\u064a\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629", cam: "\u062a\u0635\u0648\u064a\u0631 \u0627\u0644\u0645\u0646\u062a\u062c -> \u062a\u0633\u0648\u064a\u0642",
    crm: "\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0648\u0627\u0644\u0632\u0628\u0646\u0627\u0621", strat: "\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642",
    ads: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062a \u0648\u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062a\u0633\u0627\u0628", vid: "\u0633\u064a\u0646\u0627\u0631\u064a\u0648 \u0631\u064a\u0644\u0632 \u0648\u062a\u064a\u0643 \u062a\u0648\u0643",
    plan: "\u062e\u0637\u0629 \u0627\u0644\u0645\u062d\u062a\u0648\u0649 30 \u064a\u0648\u0645", calc: "\u062d\u0627\u0633\u0628\u0629 \u0627\u0644\u0623\u0631\u0628\u0627\u062d \u0627\u0644\u0635\u0627\u0641\u064a\u0629",
    mt: "\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645 \u0644\u0644\u062a\u0633\u0648\u064a\u0642 \u0648\u0627\u0644\u062a\u062c\u0627\u0631\u0629", ms: "\u0623\u0646\u0634\u0626 \u062d\u0645\u0644\u0627\u062a\u0643 \u0628\u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0648 \u0627\u0644\u0646\u0635 \u0648\u062a\u0627\u0628\u0639 \u0645\u0628\u064a\u0639\u0627\u062a\u0643.",
    camt: "\u062a\u0635\u0648\u064a\u0631 \u0627\u0644\u0645\u0646\u062a\u062c \u0644\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062a\u0633\u0648\u064a\u0642", camf: "1. \u0627\u0644\u062a\u0642\u0637 \u0635\u0648\u0631\u0629 \u0623\u0648 \u0627\u062e\u062a\u0631 \u0645\u0646 \u0627\u0644\u0645\u0639\u0631\u0636 :",
    camn: "2. \u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c :", camp: "3. \u062b\u0645\u0646 \u0627\u0644\u0628\u064a\u0639 (DH) :", camk: "\u0645\u0641\u062a\u0627\u062d Gemini (\u0627\u062e\u062a\u064a\u0627\u0631\u064a - \u0645\u062c\u0627\u0646\u064a) :",
    camb: "\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062a\u0633\u0648\u064a\u0642", ct: "\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0648\u0627\u0644\u062a\u0648\u0635\u064a\u0644",
    csv: "\u062a\u062d\u0645\u064a\u0644 \u0645\u0644\u0641 \u0625\u0643\u0633\u0644 (CSV)", cn: "\u0627\u0633\u0645 \u0627\u0644\u0632\u0628\u0648\u0646 :", ctel: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0627\u0628 :",
    cv: "\u0627\u0644\u0645\u062f\u064a\u0646\u0629 :", cp: "\u0627\u0644\u0645\u0646\u062a\u062c :", cpx: "\u062b\u0645\u0646 \u0627\u0644\u0628\u064a\u0639 (DH) :", cst: "\u062d\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 :",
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
  var ids = ["sub-brand","n-all","n-cam","n-crm","n-strat","n-ads","n-vid","n-plan","n-calc","main-title","main-sub","cam-title","l-camfile","l-camname","l-camprice","l-camkey","btn-camgen","crm-title","btn-csv","l-cnom","l-ctel","l-cvil","l-cprd","l-cpx","l-cst","btn-add","form-title","l-pnom","l-ppx","l-pdim","l-pmkt","l-pplt","l-plng","l-pcost","l-pcpa","l-pdesc","btn-gen","res-title"];
  var keys = ["sub","all","cam","crm","strat","ads","vid","plan","calc","mt","ms","camt","camf","camn","camp","camk","camb","ct","csv","cn","ctel","cv","cp","cpx","cst","add","ft","pn","ppx","pdm","pmk","ppl","plg","pco","pcp","pds","gen","rt"];
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el) el.textContent = t[keys[i]];
  }
  if (tab === "crm") showOrds(); else if (tab !== "cam") run();
}

function setTab(b) {
  var bs = document.querySelectorAll(".nb");
  for (var i = 0; i < bs.length; i++) bs[i].classList.remove("active");
  b.classList.add("active");
  tab = b.getAttribute("data-t");
  document.getElementById("box-cam").style.display = (tab === "cam") ? "block" : "none";
  document.getElementById("box-crm").style.display = (tab === "crm") ? "block" : "none";
  document.getElementById("box-form").style.display = (tab === "crm" || tab === "cam") ? "none" : "block";
  document.getElementById("box-res").style.display = (tab === "crm" || tab === "cam") ? "none" : "block";
  if (tab === "crm") showOrds(); else if (tab !== "cam") run();
}

function previewCam(e) {
  var file = e.target.files[0];
  if (!file) return;
  camMime = file.type || "image/jpeg";
  var reader = new FileReader();
  reader.onload = function (ev) {
    var img = document.getElementById("cam-preview");
    img.src = ev.target.result;
    img.style.display = "block";
    camBase64 = ev.target.result.split(",")[1];
  };
  reader.readAsDataURL(file);
}

async function runPhotoAi() {
  var out = document.getElementById("cam-out");
  var name = document.getElementById("cam-name").value.trim() || "Produit Photo";
  var px = +document.getElementById("cam-price").value || 399;
  var key = document.getElementById("cam-key").value.trim();
  var isAr = (uiLang === "ar");

  if (!camBase64) {
    out.innerHTML = '<div class="out" style="border-color:#dc2626">' + (isAr ? "\u0627\u0644\u0645\u0631\u062c\u0648 \u0627\u062e\u062a\u064a\u0627\u0631 \u0635\u0648\u0631\u0629 \u0623\u0648\u0644\u0627 !" : "Veuillez d'abord prendre ou choisir une photo !") + '</div>';
    return;
  }

  out.innerHTML = '<div class="out">' + (isAr ? "\u062c\u0627\u0631\u064a \u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0635\u0648\u0631\u0629..." : "Analyse de la photo en cours...") + '</div>';

  if (key) {
    try {
      var prompt = isAr
        ? "Analyse la photo de ce produit (" + name + ", " + px + " DH) et redige en Arabe et Darija marocaine : 1) Caracteristiques visibles 2) Publicite Facebook/Instagram 3) Script video TikTok 15s 4) Message WhatsApp."
        : "Analyse la photo de ce produit (" + name + ", " + px + " DH) et redige en Francais et Darija : 1) Analyse visuelle 2) Publicite Facebook/Instagram 3) Script video TikTok 15s 4) Message WhatsApp.";
      var res = await fetch("https://googleapis.com" + encodeURIComponent(key), {
        method: "POST",
