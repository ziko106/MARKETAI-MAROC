var currentTab = "all";
var form = document.getElementById("marketingForm");
var output = document.getElementById("output");
var navItems = document.querySelectorAll(".nav-item");
var filterLabel = document.getElementById("activeFilterLabel");
var crmSection = document.getElementById("crmSection");
var mktFormSection = document.getElementById("mktFormSection");
var resultsSection = document.getElementById("results");

var orders = JSON.parse(localStorage.getItem("marketai_orders") || "[]");
if (orders.length === 0) {
  orders = [
    { id: 1, client: "Salma Bennani", phone: "0661234567", city: "Casablanca", prod: "Tapis Berbère Moderne Luxe", price: 499, status: "delivered" },
    { id: 2, client: "Mehdi Alaoui", phone: "0662987654", city: "Marrakech", prod: "Couvre-lit Velours 3 Pièces", price: 399, status: "confirmed" }
  ];
  localStorage.setItem("marketai_orders", JSON.stringify(orders));
}

for (var i = 0; i < navItems.length; i++) {
  navItems[i].addEventListener("click", function () {
    for (var j = 0; j < navItems.length; j++) {
      navItems[j].classList.remove("active");
    }
    this.classList.add("active");
    currentTab = this.getAttribute("data-tab") || "all";

    if (currentTab === "crm") {
      crmSection.style.display = "block";
      mktFormSection.style.display = "none";
      resultsSection.style.display = "none";
      renderOrders();
    } else {
      crmSection.style.display = "none";
      mktFormSection.style.display = "block";
      resultsSection.style.display = "block";
      filterLabel.textContent = "Affichage : " + this.textContent.trim();
      runGenerator();
    }
  });
}

document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var newOrder = {
    id: Date.now(),
    client: document.getElementById("ord-client").value.trim(),
    phone: document.getElementById("ord-phone").value.trim() || "0600000000",
    city: document.getElementById("ord-city").value,
    prod: document.getElementById("ord-prod").value.trim() || "Produit",
    price: parseFloat(document.getElementById("ord-price").value) || 0,
    status: document.getElementById("ord-status").value
  };
  orders.unshift(newOrder);
  localStorage.setItem("marketai_orders", JSON.stringify(orders));
  document.getElementById("ord-client").value = "";
  document.getElementById("ord-phone").value = "";
  renderOrders();
});

function renderOrders() {
  var total = orders.length, delivered = 0, revenue = 0;
  var costUnit = parseFloat(document.getElementById("cost").value) || 210;
  var cpaUnit = parseFloat(document.getElementById("cpa").value) || 65;

  for (var i = 0; i < orders.length; i++) {
    if (orders[i].status === "delivered") {
      delivered++;
      revenue += orders[i].price;
    }
  }

  var deliveryRate = total > 0 ? Math.round((delivered / total) * 100) : 0;
  var netProfit = revenue - (delivered * (costUnit + 35)) - (total * cpaUnit);

  document.getElementById("crmKpis").innerHTML =
    '<div class="kpi-box"><span>Total Commandes</span><strong>' + total + '</strong></div>' +
    '<div class="kpi-box"><span>Taux Livraison</span><strong style="color:#006233">' + deliveryRate + '%</strong></div>' +
    '<div class="kpi-box"><span>CA Encaissé (COD)</span><strong>' + revenue + ' DH</strong></div>' +
    '<div class="kpi-box"><span>Bénéfice Net Réel</span><strong style="color:' + (netProfit >= 0 ? '#006233' : '#C1272D') + '">' + netProfit + ' DH</strong></div>';

  var listHtml = "";
  for (var j = 0; j < orders.length; j++) {
    var o = orders[j];
    listHtml +=
      '<div class="order-row">' +
        '<div><strong>' + o.client + '</strong> (' + o.city + ' • ' + o.phone + ')<br><span style="color:#64748b">' + o.prod + ' — <strong>' + o.price + ' DH</strong></span></div>' +
        '<div style="display:flex;gap:6px;align-items:center">' +
          '<select onchange="updateOrderStatus(' + j + ', this.value)" style="padding:5px;border-radius:6px;font-size:12px">' +
            '<option value="pending"' + (o.status === "pending" ? " selected" : "") + '>⏳ À confirmer</option>' +
            '<option value="confirmed"' + (o.status === "confirmed" ? " selected" : "") + '>✅ Confirmé</option>' +
            '<option value="delivered"' + (o.status === "delivered" ? " selected" : "") + '>🚚 Livré</option>' +
            '<option value="returned"' + (o.status === "returned" ? " selected" : "") + '>❌ Retour</option>' +
          '</select>' +
          '<button type="button" class="mini-btn" style="background:#006233" onclick="copyWaClient(' + j + ')">💬 WhatsApp</button>' +
          '<button type="button" class="mini-btn" style="background:#C1272D" onclick="deleteOrder(' + j + ')">🗑️</button>' +
        '</div>' +
      '</div>';
  }
  document.getElementById("ordersList").innerHTML = listHtml || "<p style='font-size:13px;color:#64748b'>Aucune commande enregistrée.</p>";
}
function updateOrderStatus(idx, val) {
  orders[idx].status = val;
  localStorage.setItem("marketai_orders", JSON.stringify(orders));
  renderOrders();
}

function deleteOrder(idx) {
  orders.splice(idx, 1);
  localStorage.setItem("marketai_orders", JSON.stringify(orders));
  renderOrders();
}

function copyWaClient(idx) {
  var o = orders[idx];
  var msg = "السلام عليكم " + o.client + "، شكراً على طلبكم (" + o.prod + " - " + o.price + " درهم). التوصيل غيكون لـ " + o.city + " خلال 24/48 ساعة. واش نأكدو الإرسال؟";
  if (navigator.clipboard) navigator.clipboard.writeText(msg);
  alert("✅ Message WhatsApp copié pour " + o.client + " !");
}

function exportOrdersCsv() {
  var csv = "Client,Telephone,Ville,Produit,Prix_DH,Statut\n";
  for (var i = 0; i < orders.length; i++) {
    var o = orders[i];
    csv += '"' + o.client + '","' + o.phone + '","' + o.city + '","' + o.prod + '",' + o.price + ',"' + o.status + '"\n';
  }
  var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "suivi_commandes_maroc.csv";
  link.click();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  runGenerator();
});

function runGenerator() {
  var data = {
    product: document.getElementById("product").value.trim() || "Tapis Berbère Moderne",
    price: parseFloat(document.getElementById("price").value) || 499,
    dimensions: document.getElementById("dimensions").value.trim() || "200 x 300 cm",
    market: document.getElementById("market").value,
    platform: document.getElementById("platform").value,
    language: document.getElementById("language").value,
    cost: parseFloat(document.getElementById("cost").value) || 200,
    cpa: parseFloat(document.getElementById("cpa").value) || 60,
    description: document.getElementById("description").value.trim() || "Qualité supérieure, livraison rapide."
  };

  var oldPrice = Math.round(data.price * 1.35);
  var shipCost = 35;
  var netProfit = data.price - data.cost - data.cpa - shipCost;
  var marginPct = data.price > 0 ? ((netProfit / data.price) * 100).toFixed(1) : "0";

  var copyDarija =
    "🔥 واش باغي تزيد لمسة فخمة لدارك بأقل ثمن؟\n" +
    "اكتشف " + data.product + " (" + data.dimensions + ") — " + data.description + "\n\n" +
    "✅ الثمن : " + data.price + " درهم فقط عوض " + oldPrice + " درهم!\n" +
    "🚚 التوصيل بالمجان لجميع المدن (" + data.market + ") والخلاص حتى تشد سلعتك في يديك (COD).\n" +
    "👇 كليكي لتحت وعمر الاستمارة دابا قبل نفاذ الكمية!";

  var copyFrench =
    "✨ Transformez votre intérieur avec " + data.product + " (" + data.dimensions + ") !\n" +
    "💎 " + data.description + "\n\n" +
    "🏷️ Offre Limitée : " + data.price + " DH seulement (au lieu de " + oldPrice + " DH).\n" +
    "🚚 Livraison GRATUITE partout (" + data.market + ") + Paiement à la livraison (COD).\n" +
    "👉 Commandez maintenant en 1 clic !";

  var copyArabic =
    "✨ جدّد ديكور منزلك بأناقة مع " + data.product + " (" + data.dimensions + ") !\n" +
    "💎 " + data.description + "\n\n" +
    "🏷️ السعر الخاص : " + data.price + " درهم فقط بدلاً من " + oldPrice + " درهم.\n" +
    "🚚 توصيل مجاني إلى (" + data.market + ") والدفع عند الاستلام.\n" +
    "👇 اطلب الآن قبل نفاد الكمية!";

  var selectedAd = (data.language === "Darija") ? copyDarija :
                   (data.language === "Français") ? copyFrench :
                   (data.language === "Arabe") ? copyArabic :
                   copyDarija + "\n\n────────────────────\n\n" + copyFrench;

  var allCards = [
    {
      cat: "strategy",
      title: "✦ 1. Stratégie Marketing & Offres Irrésistibles (" + data.market + ")",
      text: "• Produit : " + data.product + " (" + data.dimensions + ")\n• Plateforme : " + data.platform + "\n• Audience : Femmes & hommes 25–54 ans, décoration maison.\n\n🎁 OFFRES CHOC :\n1. -" + Math.round(((oldPrice - data.price) / oldPrice) * 100) + "% immédiat (" + data.price + " DH au lieu de " + oldPrice + " DH) + Livraison Gratuite.\n2. Pack Duo : 2 pièces = -100 DH supplémentaires.\n3. Garantie Confiance : Vérification avant paiement (COD)."
    },
    { cat: "ads", title: "▣ 2. Texte Publicitaire (" + data.language + ")", text: selectedAd },
    {
      cat: "ads",
      title: "💬 3. Scripts WhatsApp Closing (الدارجة)",
      text: "📩 CONFIRMATION :\n\"السلام عليكم، شكراً على طلبكم (" + data.product + " - " + data.price + " درهم). التوصيل غيكون لـ " + data.market + " خلال 24/48 ساعة. واش نأكدو الإرسال؟\"\n\n📩 RELANCE :\n\"مرحبا! بقات آخر قطع من " + data.product + " بنفس الثمن الترويجي (" + data.price + " درهم + التوصيل فابور). واش نحجزو ليك قطعة؟\""
    },
    {
      cat: "video",
      title: "▷ 4. Scénario Vidéo Reels & TikTok (15s)",
      text: "• 0–3s : Filmez la pièce vide puis déroulez " + data.product + " en transition rapide.\n• 3–8s : Zoom sur la matière (" + data.dimensions + ") et test douceur/étanchéité.\n• 8–12s : Texte : '" + data.price + " DH فقط + التوصيل فابور'.\n• 12–15s : 'كليكي لتحت وخلص حتى توصلك الأمانة للدار'."
    },
    {
      cat: "social",
      title: "◉ 5. Plan Contenu & Pub sur 30 Jours",
      text: "• Semaine 1 : 3 Reels démonstration + pub test 100–150 DH/jour sur " + data.platform + ".\n• Semaine 2 : Partage avis clients WhatsApp + photos réelles.\n• Semaine 3 : Mise en avant Pack Duo (-100 DH).\n• Semaine 4 : Couper pubs CPA > " + (data.cpa + 25) + " DH et doubler budget sur la gagnante."
    },
    {
      cat: "analytics",
      title: "▤ 6. Calculateur Marge Nette COD",
      text: "• Prix vente : " + data.price + " DH | Coût achat : -" + data.cost + " DH | Pub (CPA) : -" + data.cpa + " DH | Livraison : -" + shipCost + " DH\n• BÉNÉFICE NET PAR COMMANDE : " + (netProfit >= 0 ? "+" : "") + netProfit + " DH (" + marginPct + "%)\n• Objectif 10 ventes/jour = " + (netProfit * 10) + " DH net / jour !"
    }
  ];

  output.innerHTML = "";
  for (var k = 0; k < allCards.length; k++) {
    var item = allCards[k];
    if (currentTab !== "all" && item.cat !== currentTab) continue;

    var card = document.createElement("div");
    card.className = "output-card";
    var heading = document.createElement("h3");
    heading.textContent = item.title;
    var paragraph = document.createElement("p");
    paragraph.textContent = item.text;
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "📋 Copier le texte";
    (function (txt, btn) {
      btn.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        btn.textContent = "✅ Copié !";
        setTimeout(function () { btn.textContent = "📋 Copier le texte"; }, 1500);
      });
    })(item.text, copyBtn);

    card.appendChild(heading);
    card.appendChild(paragraph);
    card.appendChild(copyBtn);
    output.appendChild(card);
  }
}

runGenerator();
