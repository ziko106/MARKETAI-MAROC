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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: camMime, data: camBase64 } }] }] })
      });
      var data = await res.json();
      var aiText = data.candidates && data.candidates[0] && data.candidates[0].content.parts[0].text;
      if (aiText) {
        out.innerHTML = '<div class="out"><strong>Analyse Photo IA (' + name + ')</strong>\n\n' + aiText + '<br><button type="button" class="mini" onclick="cpTxt(this.parentNode.innerText)">' + T[uiLang].cpb + '</button></div>';
        return;
      }
    } catch (err) {}
  }

  var old = Math.round(px * 1.35);
  var fb = isAr
    ? "\u0625\u0639\u0644\u0627\u0646 \u062c\u0627\u0647\u0632 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 (" + name + ") :\n\u0627\u0643\u062a\u0634\u0641 " + name + " \u0628\u0646\u0641\u0633 \u0627\u0644\u062c\u0648\u062f\u0629 \u0627\u0644\u0644\u064a \u0641\u064a \u0627\u0644\u0635\u0648\u0631\u0629!\n\u0627\u0644\u062b\u0645\u0646 : " + px + " DH \u0641\u0642\u0637 \u0639\u0648\u0636 " + old + " DH + \u0627\u0644\u062a\u0648\u0635\u064a\u0644 \u0641\u0627\u0628\u0648\u0631 \u0648\u0627\u0644\u062e\u0644\u0627\u0635 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645 (COD)."
    : "Campagne prete depuis la photo (" + name + ") :\nDecouvrez " + name + " (identique a la photo) !\nOffre Speciale : " + px + " DH au lieu de " + old + " DH + Livraison Gratuite & COD.\n\nScript Video 15s : Montrez le produit sous le meme angle que la photo, zoomez sur les finitions puis affichez le prix.";
  out.innerHTML = '<div class="out"><strong>Resultat Marketing Photo</strong>\n\n' + fb + '<br><button type="button" class="mini" onclick="cpTxt(this.parentNode.innerText)">' + T[uiLang].cpb + '</button></div>';
}

function addOrd() {
  var n = document.getElementById("c-nom").value.trim();
  if (!n) return;
  ords.unshift({ nom: n, tel: document.getElementById("c-tel").value || "0600000000", vil: document.getElementById("c-vil").value, prd: document.getElementById("c-prd").value, px: +document.getElementById("c-px").value || 0, st: document.getElementById("c-st").value });
  localStorage.setItem("mk3", JSON.stringify(ords));
  document.getElementById("c-nom").value = "";
  showOrds();
}

function showOrds() {
  var tot = ords.length, liv = 0, ca = 0, co = +document.getElementById("p-cost").value || 210, cp = +document.getElementById("p-cpa").value || 65;
  for (var i = 0; i < ords.length; i++) if (ords[i].st === "liv") { liv++; ca += ords[i].px; }
  var ben = ca - (liv * (co + 35)) - (tot * cp), isAr = (uiLang === "ar");
  document.getElementById("kpis").innerHTML =
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0637\u0644\u0628\u0627\u062a" : "Commandes") + '</small><br><strong>' + tot + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u062a\u0645 \u0627\u0644\u062a\u0648\u0635\u064a\u0644" : "Livrees") + '</small><br><strong style="color:#006233">' + liv + '</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0645\u062f\u0627\u062e\u064a\u0644" : "Encaisse") + '</small><br><strong>' + ca + ' DH</strong></div>' +
    '<div class="kpi"><small>' + (isAr ? "\u0627\u0644\u0631\u0628\u062d \u0627\u0644\u0635\u0627\u0641\u064a" : "Benefice Net") + '</small><br><strong style="color:' + (ben >= 0 ? "#006233" : "#dc2626") + '">' + ben + ' DH</strong></div>';
  var h = "";
  for (var j = 0; j < ords.length; j++) {
    var o = ords[j];
    h += '<div class="out" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap"><span><strong>' + o.nom + '</strong> (' + o.vil + ' - ' + o.tel + ') : ' + o.prd + ' = <strong>' + o.px + ' DH</strong></span><div><select onchange="upd(' + j + ',this.value)" style="width:auto;margin:0;padding:4px"><option value="liv"' + (o.st === "liv" ? " selected" : "") + '>Livre</option><option value="conf"' + (o.st === "conf" ? " selected" : "") + '>Confirme</option><option value="att"' + (o.st === "att" ? " selected" : "") + '>A confirmer</option><option value="ret"' + (o.st === "ret" ? " selected" : "") + '>Retour</option></select> <button type="button" class="mini" style="background:#006233;margin:0" onclick="wa(' + j + ')">WhatsApp</button> <button type="button" class="mini" style="background:#dc2626;margin:0" onclick="del(' + j + ')">X</button></div></div>';
  }
  document.getElementById("ord-list").innerHTML = h;
}

function upd(i, v) { ords[i].st = v; localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function del(i) { ords.splice(i, 1); localStorage.setItem("mk3", JSON.stringify(ords)); showOrds(); }
function wa(i) { var o = ords[i]; cpTxt("Salam " + o.nom + ", choukran 3la talabkom (" + o.prd + " - " + o.px + " DH). Tawssil l " + o.vil + " khilal 24/48h. Wach n2akdo?"); }
function expCsv() { var c = "Client,Tel,Ville,Produit,Prix,Statut\n"; for (var i = 0; i < ords.length; i++) c += ords[i].nom + "," + ords[i].tel + "," + ords[i].vil + "," + ords[i].prd + "," + ords[i].px + "," + ords[i].st + "\n"; var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([c], { type: "text/csv" })); a.download = "commandes_cod.csv"; a.click(); }
function cpTxt(t) { if (navigator.clipboard) navigator.clipboard.writeText(t); alert(uiLang === "ar" ? "OK !" : "Copie !"); }

function run() {
  var n = document.getElementById("p-nom").value || "Produit", px = +document.getElementById("p-px").value || 499, dm = document.getElementById("p-dim").value || "", mk = document.getElementById("p-mkt").value, pl = document.getElementById("p-plt").value, lg = document.getElementById("p-lng").value, co = +document.getElementById("p-cost").value || 210, cp = +document.getElementById("p-cpa").value || 65, ds = document.getElementById("p-desc").value || "";
  var old = Math.round(px * 1.35), ben = px - co - cp - 35, isAr = (uiLang === "ar");
  var f = "Sublimez votre interieur avec " + n + " (" + dm + ") !\n" + ds + "\nOffre Speciale : " + px + " DH au lieu de " + old + " DH.\nLivraison GRATUITE (" + mk + ") + Paiement a la livraison (COD).";
  var d = "\u0648\u0627\u0634 \u0628\u0627\u063a\u064a \u062a\u0632\u064a\u062f \u0644\u0645\u0633\u0629 \u0641\u062e\u0645\u0629 \u0644\u062f\u0627\u0631\u0643\u061f\n\u0627\u0643\u062a\u0634\u0641 " + n + " (" + dm + ") - " + ds + "\n\u0627\u0644\u062b\u0645\u0646 : " + px + " DH \u0641\u0642\u0637 \u0639\u0648\u0636 " + old + " DH!\n\u0627\u0644\u062a\u0648\u0635\u064a\u0644 \u0641\u0627\u0628\u0648\u0631 (" + mk + ") \u0648\u0627\u0644\u062e\u0644\u0627\u0635 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645 (COD).";
  var ad = (lg === "darija" || lg === "ar") ? d : f;
  var items = isAr ? [
    { c: "strat", t: "1. \u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0629 \u0627\u0644\u062a\u0633\u0648\u064a\u0642 (" + mk + ")", x: "- \u0627\u0644\u0645\u0646\u0635\u0629 : " + pl + "\n- \u0627\u0644\u0639\u0631\u0636 : " + px + " DH \u0628\u062f\u0644\u0627 \u0645\u0646 " + old + " DH + \u062a\u0648\u0635\u064a\u0644 \u0645\u062c\u0627\u0646\u064a." },
    { c: "ads", t: "2. \u0646\u0635 \u0627\u0644\u0625\u0639\u0644\u0627\u0646", x: ad },
    { c: "ads", t: "3. \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062a\u0633\u0627\u0628", x: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643\u0645\u060c \u062a\u0648\u0635\u0644\u0646\u0627 \u0628\u0637\u0644\u0628\u0643\u0645 (" + n + " - " + px + " DH). \u0648\u0627\u0634 \u0646\u0623\u0643\u062f\u0648 \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u061f" },
    { c: "vid", t: "4. \u0633\u064a\u0646\u0627\u0631\u064a\u0648 \u0641\u064a\u062f\u064a\u0648 (15s)", x: "0-3s: \u0635\u0648\u0631 \u0627\u0644\u063a\u0631\u0641\u0629 \u0641\u0627\u0631\u063a\u0629 \u062b\u0645 \u0627\u0641\u062a\u062d " + n + ".\n3-10s: \u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u062c\u0648\u062f\u0629 (" + dm + ").\n10-15s: " + px + " DH + \u0627\u0644\u062a\u0648\u0635\u064a\u0644 \u0641\u0627\u0628\u0648\u0631." },
    { c: "plan", t: "5. \u062e\u0637\u0629 30 \u064a\u0648\u0645", x: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 1: 3 \u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a + \u0625\u0639\u0644\u0627\u0646 100 DH/\u064a\u0648\u0645.\n\u0627\u0644\u0623\u0633\u0628\u0648\u0639 2: \u0622\u0631\u0627\u0621 \u0627\u0644\u0632\u0628\u0646\u0627\u0621.\n\u0627\u0644\u0623\u0633\u0628\u0648\u0639 3-4: \u0645\u0636\u0627\u0639\u0641\u0629 \u0627\u0644\u0645\u064a\u0632\u0627\u0646\u064a\u0629." },
    { c: "calc", t: "6. \u062d\u0627\u0633\u0628\u0629 \u0627\u0644\u0631\u0628\u062d (COD)", x: "\u0627\u0644\u0631\u0628\u062d \u0627\u0644\u0635\u0627\u0641\u064a \u0644\u0643\u0644 \u0637\u0644\u0628 : " + ben + " DH | 10 \u0645\u0628\u064a\u0639\u0627\u062a/\u064a\u0648\u0645 = " + (ben * 10) + " DH" }
  ] : [
    { c: "strat", t: "1. Strategie Marketing & Offres (" + mk + ")", x: "- Plateforme : " + pl + "\n- Offre Choc : " + px + " DH au lieu de " + old + " DH + Livraison Gratuite.\n- Pack Duo : 2 pieces achetees = -100 DH supplementaires." },
    { c: "ads", t: "2. Texte Publicitaire (" + lg.toUpperCase() + ")", x: ad },
    { c: "ads", t: "3. Scripts WhatsApp Closing", x: "CONFIRMATION : \"Bonjour, merci pour votre commande (" + n + " - " + px + " DH). Livraison vers " + mk + " sous 24/48h. Confirmons-nous l'envoi ?\"" },
    { c: "vid", t: "4. Scenario Video Reels & TikTok (15s)", x: "- 0-3s : Filmez la piece vide puis deroulez " + n + ".\n- 3-10s : Zoom sur la matiere (" + dm + ").\n- 10-15s : Affichez '" + px + " DH + Livraison Gratuite'." },
    { c: "plan", t: "5. Plan Contenu & Pub 30 Jours", x: "- Semaine 1 : 3 Reels demo + pub test 100 DH/jour sur " + pl + ".\n- Semaine 2 : Preuves sociales (avis WhatsApp).\n- Semaine 3-4 : Pack Duo (-100 DH) et scaling." },
    { c: "calc", t: "6. Calculateur Marge Nette COD", x: "- Prix : " + px + " DH | Achat : -" + co + " DH | Pub : -" + cp + " DH | Livraison : -35 DH\n- BENEFICE NET PAR COMMANDE : " + ben + " DH (10 ventes/jour = " + (ben * 10) + " DH/jour)" }
  ];
  var h = "";
  for (var k = 0; k < items.length; k++) {
    if (tab !== "all" && items[k].c !== tab) continue;
    h += '<div class="out"><strong>' + items[k].t + '</strong>\n\n' + items[k].x + '<br><button type="button" class="mini" onclick="cpTxt(this.parentNode.innerText)">' + T[uiLang].cpb + '</button></div>';
  }
  document.getElementById("out").innerHTML = h;
}
setLang("fr");
