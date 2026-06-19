/* =========================================================
   Tredje Benet — store logic
   Product rendering, cart, water canvas, newsletter.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- product catalogue ---------- */
  var PRODUCTS = [
    {
      id: "anaconda",
      name: "Anaconda",
      sub: "Klassisk badbrief med lugn auktoritet.",
      price: 549,
      tag: "Bästsäljare",
      colors: ["#1c6e62", "#0f3d37"],
      specs: { passform: "Tight", komfort: "Generös", torktid: "4 min", confidence: 5 }
    },
    {
      id: "salami",
      name: "Salami di Milano",
      sub: "Italiensk passform, sydd för promenad på piren.",
      price: 629,
      tag: "Nyhet",
      colors: ["#e8553a", "#b23a24"],
      specs: { passform: "Slim", komfort: "Behaglig", torktid: "3 min", confidence: 4 }
    },
    {
      id: "bautasten",
      name: "Bautastenen",
      sub: "Extra stöd för den som tar trampolinen på allvar.",
      price: 699,
      tag: "Max support",
      colors: ["#3a4a8c", "#22305f"],
      specs: { passform: "Strukturerad", komfort: "Bergfast", torktid: "5 min", confidence: 5 }
    },
    {
      id: "morgonstjarnan",
      name: "Morgonstjärnan",
      sub: "Vaknar tidigt och tar plats. En optimist.",
      price: 579,
      tag: null,
      colors: ["#e6b14a", "#c8902c"],
      specs: { passform: "Regular", komfort: "Frisk", torktid: "4 min", confidence: 4 }
    },
    {
      id: "kanonkulan",
      name: "Kanonkulan",
      sub: "Kort modell. Hög profil. Inga ursäkter.",
      price: 599,
      tag: "Editor's pick",
      colors: ["#c0496b", "#8e2f4c"],
      specs: { passform: "Kort", komfort: "Kompakt", torktid: "3 min", confidence: 5 }
    },
    {
      id: "original",
      name: "Tredje Benet Original",
      sub: "Där det hela började. Tidlös, självklar, du.",
      price: 749,
      tag: "Ikon",
      colors: ["#173029", "#0a1c17"],
      specs: { passform: "Signatur", komfort: "Perfekt", torktid: "4 min", confidence: 5 }
    }
  ];

  /* ---------- trunks graphic (generated, per-product colours) ---------- */
  function trunksSVG(c1, c2, id) {
    var grad = "g-" + id;
    return (
      '<svg class="card__trunks" viewBox="0 0 200 150" role="img" aria-label="Badbyxor">' +
      '<defs><linearGradient id="' + grad + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/>' +
      "</linearGradient></defs>" +
      '<path fill="url(#' + grad + ')" d="M26 28 H174 a6 6 0 0 1 6 6 V118 a4 4 0 0 1 -4 4 H116 a4 4 0 0 1 -4 -3 L101 74 a1.5 1.5 0 0 0 -2 0 L88 119 a4 4 0 0 1 -4 3 H24 a4 4 0 0 1 -4 -4 V34 a6 6 0 0 1 6 -6 Z"/>' +
      '<rect x="20" y="28" width="160" height="12" rx="2" fill="rgba(255,255,255,0.25)"/>' +
      '<rect x="20" y="40" width="160" height="2.5" fill="rgba(0,0,0,0.12)"/>' +
      "</svg>"
    );
  }

  function meter(level) {
    var out = "";
    for (var i = 0; i < 5; i++) {
      out += i < level ? "●" : '<span class="off">●</span>';
    }
    return out;
  }

  function kr(n) { return n.toLocaleString("sv-SE") + " kr"; }

  /* ---------- render product grid ---------- */
  function renderProducts() {
    var grid = document.getElementById("productGrid");
    grid.innerHTML = PRODUCTS.map(function (p) {
      var bg = "background:linear-gradient(135deg," + p.colors[0] + "1a," + p.colors[1] + "33)";
      return (
        '<article class="card">' +
          '<div class="card__visual" style="' + bg + '">' +
            (p.tag ? '<span class="card__tag">' + p.tag + "</span>" : "") +
            trunksSVG(p.colors[0], p.colors[1], p.id) +
          "</div>" +
          '<div class="card__body">' +
            '<div class="card__title-row">' +
              '<h3 class="card__name">' + p.name + "</h3>" +
              '<span class="card__price">' + kr(p.price) + "</span>" +
            "</div>" +
            '<p class="card__sub">' + p.sub + "</p>" +
            '<ul class="spec">' +
              "<li><span>Passform</span><span>" + p.specs.passform + "</span></li>" +
              "<li><span>Komfort</span><span>" + p.specs.komfort + "</span></li>" +
              "<li><span>Torktid</span><span>" + p.specs.torktid + "</span></li>" +
              '<li><span>Självförtroende</span><span class="meter">' + meter(p.specs.confidence) + "</span></li>" +
            "</ul>" +
            '<button class="btn btn--primary btn--block card__add" data-id="' + p.id + '">Lägg i varukorg</button>' +
          "</div>" +
        "</article>"
      );
    }).join("");

    grid.querySelectorAll(".card__add").forEach(function (btn) {
      btn.addEventListener("click", function () { addToCart(btn.getAttribute("data-id")); });
    });
  }

  /* ---------- cart ---------- */
  var STORE_KEY = "tredjebenet_cart";
  var cart = loadCart();

  function loadCart() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveCart() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function findProduct(id) {
    return PRODUCTS.filter(function (p) { return p.id === id; })[0];
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    updateCart();
    showToast(findProduct(id).name + " lades i varukorgen");
  }
  function setQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) { delete cart[id]; }
    saveCart();
    updateCart();
  }

  function cartCount() {
    return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0);
  }
  function cartTotal() {
    return Object.keys(cart).reduce(function (s, id) {
      var p = findProduct(id);
      return p ? s + p.price * cart[id] : s;
    }, 0);
  }

  function updateCart() {
    document.getElementById("cartCount").textContent = cartCount();

    var items = document.getElementById("cartItems");
    var ids = Object.keys(cart);
    if (ids.length === 0) {
      items.innerHTML = '<p class="drawer__empty">Varukorgen är tom.<br />Bryggan väntar.</p>';
    } else {
      items.innerHTML = ids.map(function (id) {
        var p = findProduct(id);
        if (!p) { return ""; }
        var sw = "background:linear-gradient(135deg," + p.colors[0] + "," + p.colors[1] + ")";
        return (
          '<div class="line">' +
            '<span class="line__sw" style="' + sw + '"></span>' +
            "<div>" +
              '<div class="line__name">' + p.name + "</div>" +
              '<div class="line__meta">' +
                '<span class="qty">' +
                  '<button data-dec="' + id + '" aria-label="Minska antal">−</button>' +
                  "<span>" + cart[id] + "</span>" +
                  '<button data-inc="' + id + '" aria-label="Öka antal">+</button>' +
                "</span>" +
              "</div>" +
            "</div>" +
            '<span class="line__price">' + kr(p.price * cart[id]) + "</span>" +
          "</div>"
        );
      }).join("");

      items.querySelectorAll("[data-inc]").forEach(function (b) {
        b.addEventListener("click", function () { setQty(b.getAttribute("data-inc"), 1); });
      });
      items.querySelectorAll("[data-dec]").forEach(function (b) {
        b.addEventListener("click", function () { setQty(b.getAttribute("data-dec"), -1); });
      });
    }

    var total = cartTotal();
    document.getElementById("cartTotal").textContent = kr(total);
    var ship = document.getElementById("cartShip");
    if (total === 0) {
      ship.textContent = "";
    } else if (total >= 699) {
      ship.textContent = "✓ Du har fri frakt. Diskret, så klart.";
    } else {
      ship.textContent = kr(699 - total) + " kvar till fri frakt.";
    }
  }

  /* ---------- drawer ---------- */
  var drawer = document.getElementById("cartDrawer");
  function openDrawer() {
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("cartClose").focus();
  }
  function closeDrawer() {
    drawer.hidden = true;
    document.body.style.overflow = "";
    document.getElementById("cartOpen").focus();
  }
  document.getElementById("cartOpen").addEventListener("click", openDrawer);
  document.getElementById("cartClose").addEventListener("click", closeDrawer);
  document.getElementById("cartBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !drawer.hidden) { closeDrawer(); }
  });
  document.getElementById("checkout").addEventListener("click", function () {
    if (cartCount() === 0) { showToast("Lägg i något först — vi insisterar"); return; }
    showToast("Kassan är på låtsas. Men självförtroendet är på riktigt.");
  });

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* ---------- newsletter ---------- */
  document.getElementById("newsletter").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("email");
    var msg = document.getElementById("ctaMsg");
    if (!input.value || input.value.indexOf("@") === -1) {
      msg.textContent = "Vi behöver en giltig e-postadress.";
      input.focus();
      return;
    }
    msg.textContent = "Tack! Du står först på bryggan.";
    input.value = "";
  });

  /* ---------- hero water canvas ---------- */
  function initWater() {
    var canvas = document.getElementById("waterCanvas");
    if (!canvas) { return; }
    var ctx = canvas.getContext("2d");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var w, h, dpr;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var waves = [
      { amp: 18, len: 0.012, speed: 0.018, y: 0.62, color: "rgba(111,211,199,0.35)", lw: 2 },
      { amp: 26, len: 0.008, speed: 0.012, y: 0.74, color: "rgba(230,177,74,0.22)", lw: 2 },
      { amp: 14, len: 0.016, speed: 0.024, y: 0.86, color: "rgba(244,238,227,0.18)", lw: 1.5 }
    ];

    function drawFrame(t) {
      ctx.clearRect(0, 0, w, h);
      waves.forEach(function (wv) {
        ctx.beginPath();
        ctx.lineWidth = wv.lw;
        ctx.strokeStyle = wv.color;
        for (var x = 0; x <= w; x += 6) {
          var y = wv.y * h + Math.sin(x * wv.len + t * wv.speed) * wv.amp
                  + Math.sin(x * wv.len * 0.5 + t * wv.speed * 0.6) * wv.amp * 0.4;
          if (x === 0) { ctx.moveTo(x, y); } else { ctx.lineTo(x, y); }
        }
        ctx.stroke();
      });
    }

    if (reduced) { drawFrame(0); return; }
    var frame = 0;
    (function loop() {
      frame += 1;
      drawFrame(frame);
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- init ---------- */
  renderProducts();
  updateCart();
  initWater();
})();
