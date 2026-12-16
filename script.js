// ============================================
// CARIMOSHOP241.COM — interactions du site
// ============================================

// Adresse qui recevra les messages du formulaire de contact
const EMAIL_CONTACT = "Ksow323@gmail.com";
// Heures d'ouverture (pour l'indicateur « Ouvert / Fermé »)
const OUVERTURE = { debut: 9.5, fin: 18 }; // 9h30 → 18h00

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Année dans le pied de page
$("#year").textContent = new Date().getFullYear();

// ---------- Indicateur Ouvert / Fermé ----------
(function () {
  const chip = $(".chip");
  const now = new Date();
  const h = now.getHours() + now.getMinutes() / 60;
  const open = h >= OUVERTURE.debut && h < OUVERTURE.fin;
  chip.lastChild.textContent = open
    ? " Ouvert maintenant · jusqu'à 18h00"
    : " Fermé pour le moment · ouvre à 9h30";
  chip.classList.toggle("is-closed", !open);
})();

// ---------- En-tête, barre de progression, bouton haut ----------
const header = $(".header");
const progress = $(".progress");
const fabTop = $(".fab--top");
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("is-scrolled", y > 10);
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  fabTop.classList.toggle("is-visible", y > 700);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Menu mobile ----------
const toggle = $(".menu-toggle");
const nav = $(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
$$("a", nav).forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Lien actif dans le menu selon la section visible
const navLinks = $$('.nav a[href^="#"]');
const sectionObs = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
navLinks.forEach((a) => {
  const s = document.querySelector(a.getAttribute("href"));
  if (s) sectionObs.observe(s);
});

// ---------- Apparition au défilement ----------
const revealObs = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      revealObs.unobserve(e.target);
    }),
  { threshold: 0.12 }
);
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObs.observe(el);
});

// ---------- Produits ----------
const grid = $("#products");
const empty = $("#empty");
const search = $("#search");
let currentFilter = "tous";

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderProducts() {
  const q = search.value.trim().toLowerCase();
  const list = PRODUITS.filter((p) => {
    const okCat = currentFilter === "tous" || p.categorie === currentFilter;
    const text = [p.nom, p.description, ...p.atouts, ...p.contenu].join(" ").toLowerCase();
    return okCat && (!q || text.includes(q));
  });
  grid.innerHTML = list
    .map(
      (p, i) => `
      <article class="product" style="animation-delay:${i * 60}ms">
        <button class="product__media" data-open="${p.id}" aria-label="Voir la fiche ${escapeHtml(p.nom)}">
          <img src="${p.image}" alt="${escapeHtml(p.nom)}" loading="lazy">
          ${p.badge ? `<span class="badge">${escapeHtml(p.badge)}</span>` : ""}
        </button>
        <div class="product__body">
          <span class="product__cat">${CATEGORIES[p.categorie]}</span>
          <h3>${escapeHtml(p.nom)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="tags">${p.atouts.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="product__foot">
            <span class="product__price">${p.prix ? escapeHtml(p.prix) : "Prix en boutique"}</span>
            <div class="product__actions">
              <button class="product__more" data-open="${p.id}">Fiche</button>
              <button class="add-btn" data-add="${p.id}" aria-label="Ajouter ${escapeHtml(p.nom)} au panier">
                <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </article>`
    )
    .join("");
  empty.hidden = list.length > 0;
}

function setFilter(cat) {
  currentFilter = cat;
  $$(".filter").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === cat));
  renderProducts();
}

$$(".filter").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.filter)));
search.addEventListener("input", renderProducts);

// Cartes « univers » → filtre + défilement vers les produits
$$("[data-count-cat]").forEach((el) => {
  const n = PRODUITS.filter((p) => p.categorie === el.dataset.countCat).length;
  el.textContent = `${n} produit${n > 1 ? "s" : ""}`;
});
$$(".universe").forEach((u) =>
  u.addEventListener("click", () => {
    search.value = "";
    setFilter(u.dataset.goto);
    $("#produits").scrollIntoView({ behavior: "smooth" });
  })
);

renderProducts();

// ---------- Fiche produit ----------
const modal = $("#modal");
let modalProduct = null;

function openModal(id) {
  const p = PRODUITS.find((x) => x.id === id);
  if (!p) return;
  modalProduct = p;
  $(".modal__media img", modal).src = p.image;
  $(".modal__media img", modal).alt = p.nom;
  $("#modal-cat").textContent = CATEGORIES[p.categorie] + (p.prix ? " · " + p.prix : "");
  $("#modal-title").textContent = p.nom;
  $("#modal-desc").textContent = p.description;
  $("#modal-tags").innerHTML = p.atouts.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  $("#modal-items").innerHTML = p.contenu
    .map((c, i) =>
      p.contenu.length > 1
        ? `<li><span>${escapeHtml(c)}</span><button class="item-add" data-item="${i}" aria-label="Ajouter ${escapeHtml(c)} au panier">+</button></li>`
        : `<li><span>${escapeHtml(c)}</span></li>`
    )
    .join("");
  $("#modal-add-label").textContent = p.contenu.length > 1 ? "Ajouter toute la gamme" : "Ajouter au panier";
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  $(".modal__close", modal).focus();
}
function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("no-scroll");
}

grid.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = PRODUITS.find((x) => x.id === add.dataset.add);
    addToCart(p, null, add.closest(".product").querySelector("img"));
    add.classList.add("is-added");
    add.lastChild.textContent = " Ajouté";
    setTimeout(() => { add.classList.remove("is-added"); add.lastChild.textContent = " Ajouter"; }, 1600);
    return;
  }
  const btn = e.target.closest("[data-open]");
  if (btn) openModal(btn.dataset.open);
});
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest(".modal__close")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Ajout depuis la fiche : toute la gamme, ou un article seul avec « + »
$("#modal-add").addEventListener("click", () => {
  if (!modalProduct) return;
  addToCart(modalProduct, null, $(".modal__media img", modal));
  closeModal();
});
$("#modal-items").addEventListener("click", (e) => {
  const b = e.target.closest("[data-item]");
  if (!b || !modalProduct) return;
  addToCart(modalProduct, +b.dataset.item, $(".modal__media img", modal));
  b.classList.add("is-added");
  b.textContent = "✓";
  setTimeout(() => { b.classList.remove("is-added"); b.textContent = "+"; }, 1400);
});

// =========================================================
// PANIER
// =========================================================
const CART_KEY = "carimo-panier";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }

const cartEl = $("#cart");
const cartOverlay = $("#cart-overlay");
const cartBtn = $("#cart-open");

// "15 000 FCFA" → 15000 (ou null si pas de prix)
function parsePrix(s) {
  const n = parseInt(String(s || "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) ? n : null;
}
const formatPrix = (n) => n.toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
}

// item = index d'un article de la gamme, ou null pour la gamme complète
function addToCart(p, item, imgEl) {
  const key = item === null ? p.id : `${p.id}::${item}`;
  const line = cart.find((l) => l.key === key);
  if (line) line.qty += 1;
  else
    cart.push({
      key,
      id: p.id,
      nom: item === null ? (p.contenu.length > 1 ? `${p.nom} (gamme complète)` : p.nom) : p.contenu[item],
      sous: item === null ? CATEGORIES[p.categorie] : p.nom,
      image: p.image,
      prix: item === null ? p.prix : "",
      qty: 1,
    });
  saveCart();
  renderCart();
  flyToCart(imgEl);
  showToast(p.image, item === null ? p.nom : p.contenu[item]);
}

function renderCart() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $("#cart-count").textContent = count;
  $("#cart-head-count").textContent = count ? `(${count} article${count > 1 ? "s" : ""})` : "";
  cartBtn.classList.toggle("has-items", count > 0);
  cartEl.classList.toggle("is-empty", count === 0);

  $("#cart-list").innerHTML = cart
    .map(
      (l) => `
      <li class="cart-item" data-key="${escapeHtml(l.key)}">
        <img src="${l.image}" alt="">
        <div>
          <div class="cart-item__name">${escapeHtml(l.nom)}</div>
          <div class="cart-item__sub">${escapeHtml(l.sous)}</div>
          ${parsePrix(l.prix) !== null ? `<div class="cart-item__price">${formatPrix(parsePrix(l.prix) * l.qty)}</div>` : ""}
        </div>
        <div class="cart-item__side">
          <div class="qty">
            <button data-qty="-1" aria-label="Retirer un">−</button>
            <span>${l.qty}</span>
            <button data-qty="1" aria-label="Ajouter un">+</button>
          </div>
          <button class="cart-item__remove" data-remove>Retirer</button>
        </div>
      </li>`
    )
    .join("");

  // Total : affiché si tous les articles ont un prix
  const prix = cart.map((l) => parsePrix(l.prix));
  const total = $("#cart-total");
  if (cart.length && prix.every((n) => n !== null)) {
    const sum = cart.reduce((s, l, i) => s + prix[i] * l.qty, 0);
    total.innerHTML = `<span>Total</span><b>${formatPrix(sum)}</b>`;
  } else {
    total.innerHTML = `<div><span>Total</span><small>Les prix vous seront confirmés par la boutique.</small></div><b>${count} article${count > 1 ? "s" : ""}</b>`;
  }
}

$("#cart-list").addEventListener("click", (e) => {
  const li = e.target.closest(".cart-item");
  if (!li) return;
  const line = cart.find((l) => l.key === li.dataset.key);
  const q = e.target.closest("[data-qty]");
  if (q) {
    line.qty += +q.dataset.qty;
    if (line.qty <= 0) return removeLine(li, line);
    saveCart();
    renderCart();
  } else if (e.target.closest("[data-remove]")) {
    removeLine(li, line);
  }
});
function removeLine(li, line) {
  li.classList.add("is-removing");
  setTimeout(() => {
    cart = cart.filter((l) => l !== line);
    saveCart();
    renderCart();
  }, 280);
}
$("#cart-clear").addEventListener("click", () => {
  if (!confirm("Vider tout le panier ?")) return;
  cart = [];
  saveCart();
  renderCart();
});

function openCart() {
  cartEl.classList.add("is-open");
  cartEl.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  document.body.classList.add("no-scroll");
  hideToast();
  setTimeout(() => $("#cart-close").focus(), 300);
}
function closeCart() {
  cartEl.classList.remove("is-open");
  cartEl.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  document.body.classList.remove("no-scroll");
}
cartBtn.addEventListener("click", openCart);
$("#cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
$("#cart-browse").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cartEl.classList.contains("is-open")) closeCart();
});

// Notification « ajouté au panier »
const toast = $("#toast");
let toastTimer;
function showToast(img, text) {
  $("#toast-img").src = img;
  $("#toast-text").textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 3800);
}
function hideToast() { toast.classList.remove("is-visible"); }
$("#toast-view").addEventListener("click", openCart);

// Image qui vole jusqu'au panier
function flyToCart(imgEl) {
  cartBtn.classList.remove("bump");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("bump");
  if (!imgEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = imgEl.getBoundingClientRect();
  const to = cartBtn.getBoundingClientRect();
  if (!from.width) return;
  const fly = document.createElement("img");
  fly.src = imgEl.src;
  fly.className = "fly";
  fly.style.left = from.left + from.width / 2 - 30 + "px";
  fly.style.top = from.top + from.height / 2 - 30 + "px";
  document.body.appendChild(fly);
  requestAnimationFrame(() => {
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    fly.style.transform = `translate(${dx}px, ${dy}px) scale(.25) rotate(20deg)`;
    fly.style.opacity = ".4";
  });
  setTimeout(() => fly.remove(), 750);
}

// Envoi de la commande (ouvre la messagerie avec le récapitulatif)
$("#cart-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  let ok = true;
  $$("input[required]", f).forEach((i) => {
    const v = i.value.trim() !== "";
    i.classList.toggle("is-invalid", !v);
    if (!v) ok = false;
  });
  const status = $("#cart-status");
  if (!ok) { status.textContent = "Merci d'indiquer votre nom et votre téléphone."; return; }
  const d = new FormData(f);
  const lignes = cart.map((l) => `- ${l.qty} × ${l.nom}${l.sous ? ` (${l.sous})` : ""}${l.prix ? ` — ${l.prix}` : ""}`).join("\n");
  const body =
    `Bonjour CarimoShop241.com,\n\nJe souhaite commander :\n${lignes}\n\n` +
    `Nom : ${d.get("nom")}\nTéléphone : ${d.get("tel")}\nBoutique de retrait : ${d.get("boutique")}\n` +
    (d.get("note").trim() ? `Remarque : ${d.get("note").trim()}\n` : "") +
    `\nMerci de me confirmer la disponibilité et le prix.`;
  const subject = `Commande de ${d.get("nom")} — CarimoShop241.com`;
  window.location.href = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Votre messagerie s'ouvre avec la commande prête à envoyer. Pensez à appuyer sur « Envoyer ».";
});

renderCart();

// =========================================================
// ANIMATIONS SUPPLÉMENTAIRES
// =========================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ---------- Écran d'ouverture ----------
function hideLoader() {
  $(".loader").classList.add("is-done");
  document.body.classList.add("is-loaded");
  startCounters();
}
if (reduceMotion) hideLoader();
else {
  let done = false;
  const finish = () => { if (!done) { done = true; setTimeout(hideLoader, 300); } };
  window.addEventListener("load", () => setTimeout(finish, 900));
  setTimeout(finish, 2500); // sécurité si une image tarde
}

// ---------- Compteurs de l'accueil ----------
function startCounters() {
  $$("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now();
    const dur = 1400;
    (function step(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  });
}

// ---------- Paillettes dorées ----------
(function () {
  const canvas = $(".sparkles");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  const hero = $(".hero");
  let w, h, dots, visible = true;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (w * h) / 16000));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vy: -(Math.random() * 0.35 + 0.08), vx: (Math.random() - 0.5) * 0.15,
      t: Math.random() * Math.PI * 2,
    }));
  }
  function draw() {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy; d.t += 0.03;
        if (d.y < -5) { d.y = h + 5; d.x = Math.random() * w; }
        const a = 0.35 + Math.sin(d.t) * 0.3;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 220, 147, ${a})`;
        ctx.shadowColor = "rgba(212, 175, 55, .9)";
        ctx.shadowBlur = 8;
        ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  }
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
  window.addEventListener("resize", resize);
  resize();
  draw();
})();

// ---------- Effets à la souris (ordinateur seulement) ----------
if (finePointer && !reduceMotion) {
  // Lueur qui suit la souris
  const glow = $(".cursor-glow");
  let gx = 0, gy = 0, tx = 0, ty = 0;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    document.body.classList.add("has-cursor");
  });
  document.addEventListener("mouseleave", () => document.body.classList.remove("has-cursor"));
  (function follow() {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    requestAnimationFrame(follow);
  })();

  // Parallaxe de l'image d'accueil
  const visual = $("[data-parallax]");
  $(".hero").addEventListener("mousemove", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    visual.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translate(${x * 14}px, ${y * 14}px)`;
  });
  $(".hero").addEventListener("mouseleave", () => (visual.style.transform = ""));

  // Inclinaison 3D des cartes produits
  grid.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".product");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.classList.add("is-tilting");
    card.style.transform = `translateY(-6px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
    const media = $(".product__media", card);
    media.style.setProperty("--mx", `${x * 100}%`);
    media.style.setProperty("--my", `${y * 100}%`);
  });
  grid.addEventListener("mouseout", (e) => {
    const card = e.target.closest(".product");
    if (card && !card.contains(e.relatedTarget)) {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    }
  });

  // Boutons « aimantés »
  $$(".hero__actions .btn, .modal__actions .btn").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}

// ---------- Formulaire de contact ----------
const form = $("#contact-form");
const status = $(".form__status", form);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  $$("input[required], textarea[required]", form).forEach((field) => {
    const valid = field.checkValidity() && field.value.trim() !== "";
    field.classList.toggle("is-invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    status.textContent = "Merci de remplir correctement les champs obligatoires.";
    return;
  }
  const d = new FormData(form);
  const tel = d.get("tel") ? ` — Tél. : ${d.get("tel")}` : "";
  const subject = `CarimoShop241.com — message de ${d.get("nom")}`;
  const body = `${d.get("message")}\n\n— ${d.get("nom")} (${d.get("email")})${tel}`;
  window.location.href = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Votre messagerie s'ouvre avec le message prêt à envoyer.";
  form.reset();
});
