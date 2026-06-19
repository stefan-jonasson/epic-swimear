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

  /* ---------- colour helpers ---------- */
  function parseHex(hex) {
    var h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function toHex(rgb) {
    return "#" + rgb.map(function (n) {
      var c = Math.max(0, Math.min(255, Math.round(n))).toString(16);
      return c.length === 1 ? "0" + c : c;
    }).join("");
  }
  function mix(hex, target, amt) {
    var a = parseHex(hex);
    return toHex([a[0] + (target - a[0]) * amt, a[1] + (target - a[1]) * amt, a[2] + (target - a[2]) * amt]);
  }
  function lighten(hex, amt) { return mix(hex, 255, amt); }
  function darken(hex, amt) { return mix(hex, 0, amt); }

  /* ---------- product render (generated SVG, per-product colourway) ---------- */
  // Detailed swim-trunks illustration: fabric shading, waistband, drawstring,
  // seams, sheen and a studio contact shadow. Built once per product id.
  var TRUNKS =
    "M58 56 a10 10 0 0 1 10 -10 H252 a10 10 0 0 1 10 10 " +
    "l5 96 q3 24 -4 44 l-11 34 a12 12 0 0 1 -12 9 H190 q-11 0 -14 -10 " +
    "l-14 -54 q-2 -7 -4 0 l-14 54 q-3 10 -14 10 H82 a12 12 0 0 1 -12 -9 " +
    "l-11 -34 q-7 -20 -4 -44 Z";

  function trunksSVG(c1, c2, id) {
    var hi = lighten(c1, 0.42);
    var mid = c1;
    var lo = darken(c2, 0.22);
    var band = lighten(c1, 0.18);
    var bandHi = lighten(c1, 0.55);
    var seam = darken(c2, 0.35);
    var u = "t" + id;
    return (
      '<svg class="card__trunks" viewBox="0 0 320 250" role="img" aria-label="Badbyxor, ' + id + '">' +
        "<defs>" +
          '<linearGradient id="fab-' + u + '" x1="0" y1="0" x2="0.15" y2="1">' +
            '<stop offset="0" stop-color="' + hi + '"/>' +
            '<stop offset="0.45" stop-color="' + mid + '"/>' +
            '<stop offset="1" stop-color="' + lo + '"/>' +
          "</linearGradient>" +
          '<linearGradient id="edge-' + u + '" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0" stop-color="#000" stop-opacity="0.28"/>' +
            '<stop offset="0.2" stop-color="#000" stop-opacity="0"/>' +
            '<stop offset="0.8" stop-color="#000" stop-opacity="0"/>' +
            '<stop offset="1" stop-color="#000" stop-opacity="0.3"/>' +
          "</linearGradient>" +
          '<linearGradient id="band-' + u + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="' + bandHi + '"/>' +
            '<stop offset="1" stop-color="' + band + '"/>' +
          "</linearGradient>" +
          '<filter id="soft-' + u + '" x="-30%" y="-30%" width="160%" height="160%">' +
            '<feGaussianBlur stdDeviation="7"/>' +
          "</filter>" +
          '<clipPath id="clip-' + u + '"><path d="' + TRUNKS + '"/></clipPath>' +
        "</defs>" +
        '<ellipse cx="162" cy="236" rx="116" ry="13" fill="#000" opacity="0.16" filter="url(#soft-' + u + ')"/>' +
        '<path d="' + TRUNKS + '" fill="url(#fab-' + u + ')"/>' +
        '<g clip-path="url(#clip-' + u + ')">' +
          '<path d="' + TRUNKS + '" fill="url(#edge-' + u + ')"/>' +
          '<ellipse cx="118" cy="96" rx="60" ry="40" fill="#fff" opacity="0.16" filter="url(#soft-' + u + ')"/>' +
          '<path d="M160 86 L160 150" stroke="' + seam + '" stroke-width="2.5" opacity="0.4" fill="none"/>' +
          '<path d="M150 210 q12 6 22 0" stroke="' + seam + '" stroke-width="2" opacity="0.3" fill="none" stroke-dasharray="4 4"/>' +
        "</g>" +
        // waistband
        '<rect x="55" y="44" width="210" height="30" rx="9" fill="url(#band-' + u + ')"/>' +
        '<line x1="62" y1="52" x2="258" y2="52" stroke="' + lo + '" stroke-width="1.4" opacity="0.45" stroke-dasharray="5 4"/>' +
        '<line x1="62" y1="67" x2="258" y2="67" stroke="' + lo + '" stroke-width="1.4" opacity="0.45" stroke-dasharray="5 4"/>' +
        // drawstring bow
        '<path d="M150 74 q-22 -6 -30 4 q12 8 30 -1 Z" fill="' + lo + '" opacity="0.85"/>' +
        '<path d="M170 74 q22 -6 30 4 q-12 8 -30 -1 Z" fill="' + lo + '" opacity="0.85"/>' +
        '<path d="M152 74 l-6 22 M168 74 l6 22" stroke="' + lo + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="160" cy="74" r="5.5" fill="' + seam + '"/>' +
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
      var bg = "background:radial-gradient(78% 70% at 50% 30%, #fdfbf6 0%, " +
        lighten(p.colors[0], 0.82) + " 62%, " + lighten(p.colors[0], 0.62) + " 100%)";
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
