"use strict";

// Product Data
const newArrivalsData = [
  {
    id: 1,
    name: "T-Shirt with Tape Details",
    price: 120,
    originalPrice: null,
    rating: 4.5,
    reviews: 145,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80",
    badge: "new",
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    rating: 3.5,
    reviews: 221,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80",
    badge: null,
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180,
    originalPrice: null,
    rating: 4.5,
    reviews: 89,
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&h=500&fit=crop&q=80",
    badge: null,
  },
  {
    id: 4,
    name: "Sleeve Striped Tee",
    price: 130,
    originalPrice: 160,
    rating: 4.0,
    reviews: 312,
    img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=500&fit=crop&q=80",
    badge: "sale",
  },
];

// Top Selling Data
const topSellingData = [
  {
    id: 5,
    name: "Vertical Striped Shirt",
    price: 212,
    originalPrice: 232,
    rating: 5.0,
    reviews: 180,
    img: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=400&h=500&fit=crop&q=80",
    badge: null,
  },
  {
    id: 6,
    name: "Courage Graphic Tee",
    price: 145,
    originalPrice: null,
    rating: 4.0,
    reviews: 95,
    img: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=400&h=500&fit=crop&q=80",
    badge: null,
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    price: 80,
    originalPrice: null,
    rating: 3.0,
    reviews: 54,
    img: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=400&h=500&fit=crop&q=80",
    badge: null,
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    price: 210,
    originalPrice: null,
    rating: 4.5,
    reviews: 267,
    img: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=400&h=500&fit=crop&q=80",
    badge: "new",
  },
];

// Testimonial Data
const testimonialsData = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Luxora. From casual wear to elegant dresses, every piece has exceeded my expectations.",
    verified: true,
  },
  {
    name: "Alex K.",
    rating: 5,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Luxora. The range of options they offer is truly remarkable.",
    verified: true,
  },
  {
    name: "James L.",
    rating: 5,
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Luxora. The selection is on-point with the latest trends.",
    verified: true,
  },
  {
    name: "Priya S.",
    rating: 4,
    text: "Excellent quality and fast delivery! The fabrics feel premium and the sizes are true to chart. Will definitely be ordering again soon.",
    verified: true,
  },
  {
    name: "Omar F.",
    rating: 5,
    text: "LUXORA has become my go-to for all things fashion. The curation is excellent and customer service is top notch. Highly recommend!",
    verified: true,
  },
];

// Render Stars
function renderStars(rating) {
  let html = '<div class="stars" aria-label="Rating: ' + rating + ' out of 5">';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      html += '<span class="star" aria-hidden="true">★</span>';
    } else if (rating >= i - 0.5) {
      html +=
        '<span class="star" aria-hidden="true" style="opacity:.5;">★</span>';
    } else {
      html += '<span class="star star-empty" aria-hidden="true">★</span>';
    }
  }
  html += "</div>";
  return html;
}

// Render Product Card
function renderProduct(p) {
  const badgeHtml =
    p.badge === "new"
      ? '<span class="badge-new">New</span>'
      : p.badge === "sale"
        ? '<span class="badge-sale">Sale</span>'
        : "";

  const priceHtml = p.originalPrice
    ? `<span class="product-price">$${p.price}</span><span class="product-price-original">$${p.originalPrice}</span>`
    : `<span class="product-price">$${p.price}</span>`;

  return `
    <article class="product-card reveal" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">
      <div class="product-img-wrap">
        ${badgeHtml ? `<div class="product-badge-wrap">${badgeHtml}</div>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <button class="product-quick-add" aria-label="Add ${p.name} to cart">Add to Cart</button>
      </div>
      <h3 class="product-name">${p.name}</h3>
      <div class="rating-row">
        ${renderStars(p.rating)}
        <span>${p.rating}/5 <span>(${p.reviews})</span></span>
      </div>
      <div class="product-price-row" style="margin-top:6px;">
        ${priceHtml}
      </div>
    </article>
  `;
}

// Render Testimonial Card
function renderTestimonial(t) {
  return `
    <div class="testi-card">
      ${renderStars(t.rating)}
      <div class="testi-name">
        ${t.name}
        ${t.verified ? '<span class="testi-verified" title="Verified Purchase">✔</span>' : ""}
      </div>
      <p class="testi-text">"${t.text}"</p>
    </div>
  `;
}

// Initialize Grids
document.getElementById("arrivals-grid").innerHTML = newArrivalsData
  .map(renderProduct)
  .join("");
document.getElementById("selling-grid").innerHTML = topSellingData
  .map(renderProduct)
  .join("");
document.getElementById("testi-track").innerHTML = testimonialsData
  .map(renderTestimonial)
  .join("");

// Cart State
let cart = [];

function cartTotal() {
  return cart.reduce((sum, i) => sum + i.price, 0);
}

function updateCartUI() {
  const count = cart.length;
  const countEl = document.getElementById("cart-count");
  countEl.textContent = count;
  count > 0 ? countEl.classList.add("show") : countEl.classList.remove("show");

  const listEl = document.getElementById("cart-items-list");
  const footerEl = document.getElementById("cart-footer");

  if (count === 0) {
    listEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <p>Your cart is empty.<br>Start shopping!</p>
      </div>`;
    footerEl.style.display = "none";
    return;
  }

  footerEl.style.display = "block";
  listEl.innerHTML = cart
    .map(
      (item, idx) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
        <button class="cart-item-remove" data-idx="${idx}">Remove</button>
      </div>
    </div>
  `,
    )
    .join("");

  document.getElementById("cart-subtotal-val").textContent =
    `$${cartTotal().toFixed(2)}`;
  document.getElementById("cart-total-val").textContent =
    `$${cartTotal().toFixed(2)}`;

  // Remove handlers
  listEl.querySelectorAll(".cart-item-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.splice(parseInt(btn.dataset.idx), 1);
      updateCartUI();
    });
  });
}

function addToCart(id, name, price, img) {
  cart.push({ id, name, price: parseFloat(price), img });
  updateCartUI();
  openCart();
}

// Cart Drawer
function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
document.getElementById("cart-overlay").addEventListener("click", closeCart);

// Quick Add via event delegation
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".product-quick-add");
  if (!btn) return;
  const card = btn.closest(".product-card");
  addToCart(
    card.dataset.id,
    card.dataset.name,
    card.dataset.price,
    card.dataset.img,
  );
});

// Announce bar close
document.getElementById("announce-close").addEventListener("click", () => {
  document.getElementById("announce-bar").classList.add("hidden");
});

// Hamburger / Mobile Menu
function closeMobMenu() {
  document.getElementById("mob-menu").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
  document.getElementById("hamburger").setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

document.getElementById("hamburger").addEventListener("click", () => {
  const menu = document.getElementById("mob-menu");
  const ham = document.getElementById("hamburger");
  const isOpen = menu.classList.toggle("open");
  ham.classList.toggle("open", isOpen);
  ham.setAttribute("aria-expanded", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
  menu.style.display = "block";
});

document.getElementById("mob-close").addEventListener("click", closeMobMenu);

// Search Modal
const allProducts = [...newArrivalsData, ...topSellingData];

function openSearchModal() {
  document.getElementById("search-modal").classList.add("open");
  document.getElementById("search-modal-overlay").classList.add("open");
  document
    .getElementById("search-modal-overlay")
    .removeAttribute("aria-hidden");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("search-modal-input").focus(), 80);
}

function closeSearchModal() {
  document.getElementById("search-modal").classList.remove("open");
  document.getElementById("search-modal-overlay").classList.add("open");
  document
    .getElementById("search-modal-overlay")
    .setAttribute("aria-hidden", "true");
  document.getElementById("search-modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
  document.getElementById("search-modal-input").value = "";
  document.getElementById("search-results-preview").classList.remove("show");
  document.getElementById("search-hints").style.display = "";
  document.getElementById("search-clear-btn").classList.remove("show");
}

function runSearch(query) {
  const q = query.trim().toLowerCase();
  const resultsWrap = document.getElementById("search-results-preview");
  const resultsList = document.getElementById("search-results-list");
  const hintsEl = document.getElementById("search-hints");
  const clearBtn = document.getElementById("search-clear-btn");

  clearBtn.classList.toggle("show", q.length > 0);

  if (!q) {
    resultsWrap.classList.remove("show");
    hintsEl.style.display = "";
    return;
  }

  hintsEl.style.display = "none";
  const matches = allProducts.filter((p) => p.name.toLowerCase().includes(q));

  resultsWrap.classList.add("show");

  if (matches.length === 0) {
    resultsList.innerHTML = `<div class="search-no-results">No results for "<strong>${query}</strong>"</div>`;
    return;
  }

  resultsList.innerHTML = matches
    .slice(0, 5)
    .map(
      (p) => `
    <div class="search-result-item" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">
      <img class="search-result-img" src="${p.img}" alt="${p.name}" />
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">$${p.price}</div>
      </div>
    </div>
  `,
    )
    .join("");

  // Click result → add to cart
  resultsList.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      addToCart(
        item.dataset.id,
        item.dataset.name,
        item.dataset.price,
        item.dataset.img,
      );
      closeSearchModal();
    });
  });
}

// Hint tag click → fill input and search
document.querySelectorAll(".search-hint-tag").forEach((tag) => {
  tag.addEventListener("click", () => {
    document.getElementById("search-modal-input").value = tag.textContent;
    runSearch(tag.textContent);
  });
});

document
  .getElementById("search-toggle")
  .addEventListener("click", openSearchModal);
document
  .getElementById("search-modal-close")
  .addEventListener("click", closeSearchModal);
document
  .getElementById("search-modal-overlay")
  .addEventListener("click", closeSearchModal);

document
  .getElementById("search-modal-input")
  .addEventListener("input", (e) => runSearch(e.target.value));

document.getElementById("search-clear-btn").addEventListener("click", () => {
  document.getElementById("search-modal-input").value = "";
  runSearch("");
  document.getElementById("search-modal-input").focus();
});

// Keyboard: Escape closes modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (document.getElementById("search-modal").classList.contains("open"))
      closeSearchModal();
  }
});

// Navbar scroll
window.addEventListener(
  "scroll",
  () => {
    document
      .getElementById("navbar")
      .classList.toggle("scrolled", window.scrollY > 10);
  },
  { passive: true },
);

// Testimonials Carousel
let testiIdx = 0;
const TESTI_VISIBLE = () =>
  window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
const CARD_W = () => {
  const card = document.querySelector(".testi-card");
  if (!card) return 320;
  return card.offsetWidth + 20; // width + gap
};

function updateTesti() {
  const track = document.getElementById("testi-track");
  const max = testimonialsData.length - TESTI_VISIBLE();
  if (testiIdx > max) testiIdx = max;
  if (testiIdx < 0) testiIdx = 0;
  track.style.transform = `translateX(-${testiIdx * CARD_W()}px)`;
}

document.getElementById("testi-prev").addEventListener("click", () => {
  testiIdx--;
  updateTesti();
});
document.getElementById("testi-next").addEventListener("click", () => {
  testiIdx++;
  updateTesti();
});

// Scroll Reveal
const revealObs = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObs.unobserve(e.target);
      }
    }),
  { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// Re-observe after grids render
setTimeout(() => {
  document
    .querySelectorAll(".reveal:not(.visible)")
    .forEach((el) => revealObs.observe(el));
}, 100);

// Smooth scroll offset for sticky nav
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById("navbar").offsetHeight;
    const y = target.getBoundingClientRect().top + window.scrollY - navH - 12;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});

// Newsletter
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const btn = e.target.querySelector("button");
  btn.textContent = "✓ Subscribed!";
  btn.style.background = "#059669";
  input.value = "";
  setTimeout(() => {
    btn.textContent = "Subscribe to Newsletter";
    btn.style.background = "";
  }, 3000);
}

// Init mobile menu display
document.getElementById("mob-menu").style.display = "block";
