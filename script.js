/* =========================
   DATA PRODUK
========================= */
const PRODUCTS = [
  {
    id: 'pegasus-plus',
    name: 'Pegasus Plus',
    bgText: 'PEGASUS',
    category: 'running',
    subtitle: 'Road Running Shoes',
    price: 3199000,
    rating: '4.9',
    badge: 'Flagship',
    colorName: 'Crimson Pulse',
    heroGradient: 'radial-gradient(circle at 60% 45%, #ff85a2 0%, #ff5c8a 42%, #e63973 100%)',
    accent: '#e63973',
    description:
      'Dirancang dengan bantalan ZoomX ultra-ringan dan upper bernapas untuk responsivitas maksimal di setiap langkah.',
    specs:
      'Upper Flyknit berlapis ganda, midsole ZoomX foam penuh, bobot 245g (size 42), heel-to-toe drop 10mm, outsole karet waffle tahan abrasi.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 'pegasus-gold',
    name: 'Pegasus 41 Solar',
    bgText: 'SOLAR',
    category: 'running',
    subtitle: 'Speed & Marathon Series',
    price: 2799000,
    rating: '4.8',
    badge: 'Trending',
    colorName: 'Amber Gold',
    heroGradient: 'radial-gradient(circle at 60% 45%, #ffd166 0%, #f7b733 45%, #e67e22 100%)',
    accent: '#e67e22',
    description:
      'Edisi khusus berenergi tinggi dengan dual Air Zoom unit untuk dorongan ekstra pada tempo run maupun race day.',
    specs:
      'Dual Air Zoom units, ReactX foam midsole (+13% energy return), engineered mesh upper, bobot 251g, reflective heel tab.',
    images: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584735175315-9d5df23be620?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 'pegasus-trail',
    name: 'Pegasus Trail 4 GTX',
    bgText: 'TRAIL',
    category: 'trail',
    subtitle: 'Waterproof Trail Running',
    price: 2999000,
    rating: '4.9',
    badge: 'GORE-TEX',
    colorName: 'Urban Slate',
    heroGradient: 'radial-gradient(circle at 60% 45%, #a18cd1 0%, #6f63c2 48%, #3c3473 100%)',
    accent: '#6f63c2',
    description:
      'Lapisan GORE-TEX tahan air dipadukan outsole traksi tinggi untuk menaklukkan aspal basah maupun jalur off-road.',
    specs:
      'Membran GORE-TEX waterproof, React midsole tahan benturan, generative traction outsole, pelindung pergelangan kaki anti-kerikil.',
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 'aero-street',
    name: 'Aero Drift Low',
    bgText: 'LIFESTYLE',
    category: 'lifestyle',
    subtitle: 'Daily Urban Minimalist',
    price: 2199000,
    rating: '4.7',
    badge: 'New',
    colorName: 'Cloud Mint',
    heroGradient: 'radial-gradient(circle at 60% 45%, #6ee7b7 0%, #10b981 48%, #047857 100%)',
    accent: '#10b981',
    description:
      'Siluet bersih untuk mobilitas harian dengan insole memory foam empuk dan kulit sintetis premium.',
    specs:
      'Microfiber vegan leather, cupsole rubber ringan, insole dual-density, cocok dipakai seharian.',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80',
    ],
  },
];

const SIZES = ['38', '39', '40', '41', '42', '43', '44', '45'];

/* =========================
   STATE (Persisted in localStorage)
========================= */
let activeProductId = PRODUCTS[0].id;
let selectedSize = '42';
let currentFilter = 'all';
let promoApplied = false;
let customAccent = { name: 'Original', filter: 'none' };

let cart = JSON.parse(localStorage.getItem('stridex_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('stridex_wishlist') || '[]');

/* =========================
   HELPERS
========================= */
const formatIDR = (num) => 'Rp ' + num.toLocaleString('id-ID');
const getActiveProduct = () => PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];

const saveState = () => {
  localStorage.setItem('stridex_cart', JSON.stringify(cart));
  localStorage.setItem('stridex_wishlist', JSON.stringify(wishlist));
};

const showToast = (msg) => {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);

  anime({
    targets: toast,
    translateY: [20, 0],
    opacity: [0, 1],
    duration: 350,
    easing: 'easeOutExpo',
  });

  setTimeout(() => {
    anime({
      targets: toast,
      opacity: [1, 0],
      translateY: [0, 12],
      duration: 300,
      easing: 'easeInExpo',
      complete: () => toast.remove(),
    });
  }, 2600);
};

/* =========================
   INITIALIZATION
========================= */
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initSmoothScroll();
  initCursorGlow();
  renderHeroThumbs();
  renderCollection();
  renderSizes();
  renderProductDetail(getActiveProduct());
  renderCart();
  renderWishlist();
  initAccordions();
  initHeroEntrance();
  initScrollReveals();
  bindEvents();
});

/* =========================
   LENIS ULTRA-SMOOTH SCROLL
========================= */
let lenis;
function initSmoothScroll() {
  lenis = new Lenis({
    duration: 1.35,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        e.preventDefault();
        lenis.scrollTo(targetId, { offset: -60, duration: 1.2 });
      }
    });
  });

  // Navbar scrolled state
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* =========================
   CURSOR GLOW (Desktop)
========================= */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.opacity = '1';
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  }
}

/* =========================
   ANIME.JS ANIMATIONS
========================= */
function initHeroEntrance() {
  anime.timeline({ easing: 'easeOutExpo' })
    .add({
      targets: '.reveal-hero',
      translateY: [32, 0],
      opacity: [0, 1],
      duration: 900,
      delay: anime.stagger(120),
    })
    .add(
      {
        targets: '#heroShoeImg',
        scale: [0.82, 1],
        rotate: [-22, -12],
        opacity: [0, 1],
        duration: 1100,
      },
      '-=700'
    )
    .add(
      {
        targets: '#heroBgText',
        opacity: [0, 1],
        scale: [1.08, 1],
        duration: 1200,
      },
      '-=900'
    );

  // Floating ambient motion
  anime({
    targets: '#heroShoeWrap',
    translateY: [-8, 10],
    duration: 2800,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
  });
}

function initScrollReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target,
            translateY: [32, 0],
            opacity: [0, 1],
            duration: 850,
            easing: 'easeOutExpo',
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
}

/* =========================
   RENDERING
========================= */
function renderHeroThumbs() {
  const wrap = document.getElementById('heroThumbs');
  wrap.innerHTML = PRODUCTS.slice(0, 3)
    .map(
      (p) => `
      <button class="hero-thumb ${p.id === activeProductId ? 'active' : ''}" data-id="${p.id}" title="${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" />
      </button>
    `
    )
    .join('');

  wrap.querySelectorAll('.hero-thumb').forEach((btn) => {
    btn.addEventListener('click', () => selectProduct(btn.dataset.id, false));
  });
}

function renderCollection() {
  const grid = document.getElementById('collectionGrid');
  const filtered =
    currentFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === currentFilter);

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card ${p.id === activeProductId ? 'active-card' : ''}" data-id="${p.id}">
        <div class="card-img-wrap">
          <span class="card-badge">${p.badge}</span>
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.name}</h3>
          <span class="card-cat">${p.subtitle}</span>
          <div class="card-footer">
            <span class="card-price">${formatIDR(p.price)}</span>
            <button class="card-action-btn" data-view-id="${p.id}">Inspect</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', () => selectProduct(card.dataset.id, true));
  });

  anime({
    targets: '.product-card',
    scale: [0.95, 1],
    opacity: [0, 1],
    duration: 500,
    delay: anime.stagger(70),
    easing: 'easeOutExpo',
  });
}

function renderSizes() {
  const grid = document.getElementById('sizeGrid');
  grid.innerHTML = SIZES.map(
    (s) => `
    <button class="size-btn ${s === selectedSize ? 'active' : ''}" data-size="${s}">EU ${s}</button>
  `
  ).join('');

  grid.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSize = btn.dataset.size;
      grid.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

function selectProduct(id, scrollToDetail = false) {
  activeProductId = id;
  const product = getActiveProduct();

  // Dynamic Hero Theme update
  document.documentElement.style.setProperty('--bg-hero', product.heroGradient);
  document.documentElement.style.setProperty('--accent', product.accent);
  document.getElementById('heroBgText').textContent = product.bgText;
  document.getElementById('heroTitle').textContent = product.name;
  document.getElementById('heroDesc').textContent = product.description;
  document.getElementById('heroPrice').textContent = formatIDR(product.price);

  const heroImg = document.getElementById('heroShoeImg');
  anime({
    targets: heroImg,
    opacity: [0.2, 1],
    scale: [0.88, 1],
    rotate: [-20, -12],
    duration: 600,
    easing: 'easeOutExpo',
  });
  heroImg.src = product.images[0];

  renderHeroThumbs();
  renderCollection();
  renderProductDetail(product);

  if (scrollToDetail) {
    lenis.scrollTo('#detail', { offset: -60, duration: 1.1 });
  }
}

function renderProductDetail(product) {
  document.getElementById('detailBreadcrumb').textContent = `Footwear / ${product.category.toUpperCase()} / ${product.name}`;
  document.getElementById('detailTitle').textContent = product.name;
  document.getElementById('detailSubtitle').textContent = product.subtitle;
  document.getElementById('detailPrice').textContent = formatIDR(product.price);
  document.getElementById('detailRating').textContent = product.rating;
  document.getElementById('selectedColorName').textContent = product.colorName;
  document.getElementById('detailSpecs').textContent = product.specs;

  // Wishlist icon state
  const isWished = wishlist.includes(product.id);
  document.getElementById('detailWishlistBtn').classList.toggle('active', isWished);

  // Gallery 2x2
  const gallery = document.getElementById('detailGallery');
  gallery.innerHTML = product.images
    .map(
      (img, i) => `
      <div class="gallery-tile" data-img="${img}">
        <img src="${img}" alt="${product.name} view ${i + 1}" />
      </div>
    `
    )
    .join('');

  gallery.querySelectorAll('.gallery-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      document.getElementById('lightboxImg').src = tile.dataset.img;
      openModal('lightboxModal');
    });
  });

  // Colorway / Inspiration switcher
  const variantGrid = document.getElementById('detailVariantGrid');
  variantGrid.innerHTML = PRODUCTS.map(
    (p) => `
    <button class="variant-btn ${p.id === product.id ? 'active' : ''}" data-id="${p.id}" title="${p.colorName}">
      <img src="${p.images[0]}" alt="${p.colorName}" />
    </button>
  `
  ).join('');

  variantGrid.querySelectorAll('.variant-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectProduct(btn.dataset.id, false));
  });
}

/* =========================
   CART & WISHLIST
========================= */
function addToCart(product, size, accent = 'Original') {
  const key = `${product.id}-${size}-${accent}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      size,
      accent,
      image: product.images[0],
      qty: 1,
    });
  }
  saveState();
  renderCart();
  showToast(`${product.name} (EU ${size}) ditambahkan ke tas`);
}

function renderCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = totalQty;
  document.getElementById('cartDrawerCount').textContent = totalQty;

  const container = document.getElementById('cartItemsContainer');
  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state">Tas belanjamu masih kosong. Yuk pilih sepatu favoritmu!</div>`;
  } else {
    container.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">EU ${item.size} · ${item.accent}</div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button data-dec="${item.key}">−</button>
                <span>${item.qty}</span>
                <button data-inc="${item.key}">+</button>
              </div>
              <strong>${formatIDR(item.price * item.qty)}</strong>
            </div>
            <button class="remove-btn" data-rem="${item.key}">Remove</button>
          </div>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const it = cart.find((i) => i.key === b.dataset.inc);
        if (it) it.qty++;
        saveState();
        renderCart();
      });
    });

    container.querySelectorAll('[data-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const it = cart.find((i) => i.key === b.dataset.dec);
        if (it && it.qty > 1) it.qty--;
        else cart = cart.filter((i) => i.key !== b.dataset.dec);
        saveState();
        renderCart();
      });
    });

    container.querySelectorAll('[data-rem]').forEach((b) => {
      b.addEventListener('click', () => {
        cart = cart.filter((i) => i.key !== b.dataset.rem);
        saveState();
        renderCart();
      });
    });
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  document.getElementById('cartSubtotal').textContent = formatIDR(subtotal);
  document.getElementById('discountRow').style.display = promoApplied ? 'flex' : 'none';
  document.getElementById('cartDiscount').textContent = '-' + formatIDR(discount);
  document.getElementById('cartTotal').textContent = formatIDR(total);
  document.getElementById('checkoutTotal').textContent = formatIDR(total);
}

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast('Dihapus dari Wishlist');
  } else {
    wishlist.push(productId);
    showToast('Disimpan ke Wishlist');
  }
  saveState();
  renderWishlist();
  renderProductDetail(getActiveProduct());
}

function renderWishlist() {
  document.getElementById('wishlistBadge').textContent = wishlist.length;
  document.getElementById('wishlistDrawerCount').textContent = wishlist.length;

  const container = document.getElementById('wishlistItemsContainer');
  if (wishlist.length === 0) {
    container.innerHTML = `<div class="empty-state">Belum ada sepatu yang disimpan.</div>`;
    return;
  }

  container.innerHTML = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (p) => `
      <div class="cart-item">
        <img src="${p.images[0]}" alt="${p.name}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${p.name}</div>
          <div class="cart-item-meta">${formatIDR(p.price)}</div>
          <div class="cart-item-bottom">
            <button class="card-action-btn" data-wish-add="${p.id}">Add to Bag</button>
            <button class="remove-btn" data-wish-rem="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('[data-wish-add]').forEach((b) => {
    b.addEventListener('click', () => {
      const p = PRODUCTS.find((x) => x.id === b.dataset.wishAdd);
      if (p) addToCart(p, selectedSize);
    });
  });

  container.querySelectorAll('[data-wish-rem]').forEach((b) => {
    b.addEventListener('click', () => toggleWishlist(b.dataset.wishRem));
  });
}

/* =========================
   UI CONTROLS (Drawer/Modal/Accordion)
========================= */
const overlay = document.getElementById('overlay');

function openDrawer(id) {
  overlay.classList.add('show');
  document.getElementById(id).classList.add('open');
}

function closeAllDrawersAndModals() {
  overlay.classList.remove('show');
  document.querySelectorAll('.drawer, .modal').forEach((el) => el.classList.remove('open'));
}

function openModal(id) {
  overlay.classList.add('show');
  document.getElementById(id).classList.add('open');
}

function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      trigger.parentElement.classList.toggle('open');
    });
  });
}

/* =========================
   EVENT BINDINGS
========================= */
function bindEvents() {
  overlay.addEventListener('click', closeAllDrawersAndModals);

  // Drawers
  document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
  document.getElementById('closeCartBtn').addEventListener('click', closeAllDrawersAndModals);
  document.getElementById('openWishlistBtn').addEventListener('click', () => openDrawer('wishlistDrawer'));
  document.getElementById('closeWishlistBtn').addEventListener('click', closeAllDrawersAndModals);

  // Close Modal buttons
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllDrawersAndModals);
  });

  // Add to bag buttons
  document.getElementById('heroQuickAddBtn').addEventListener('click', () => {
    addToCart(getActiveProduct(), selectedSize);
    openDrawer('cartDrawer');
  });

  document.getElementById('detailAddToBagBtn').addEventListener('click', () => {
    addToCart(getActiveProduct(), selectedSize);
    openDrawer('cartDrawer');
  });

  // Wishlist toggle
  document.getElementById('detailWishlistBtn').addEventListener('click', () => {
    toggleWishlist(activeProductId);
  });

  // Collection filter tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentFilter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderCollection();
    });
  });

  // Search Modal
  document.getElementById('openSearchBtn').addEventListener('click', () => {
    openModal('searchModal');
    renderSearchResults('');
    setTimeout(() => document.getElementById('searchInput').focus(), 150);
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  // Size Guide Modal
  document.getElementById('openSizeGuideBtn').addEventListener('click', () => openModal('sizeGuideModal'));

  // Customize Modal
  document.getElementById('openCustomizeBtn').addEventListener('click', () => {
    const p = getActiveProduct();
    document.getElementById('customPreviewImg').src = p.images[0];
    document.getElementById('customPreviewImg').style.filter = customAccent.filter;
    openModal('customizeModal');
  });

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      customAccent = { name: sw.dataset.accent, filter: sw.dataset.filter };
      document.getElementById('customAccentLabel').textContent = customAccent.name;
      document.getElementById('customPreviewImg').style.filter = customAccent.filter;
    });
  });

  document.getElementById('saveCustomBtn').addEventListener('click', () => {
    addToCart(getActiveProduct(), selectedSize, `Custom: ${customAccent.name}`);
    closeAllDrawersAndModals();
    openDrawer('cartDrawer');
  });

  // Promo Code
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'RUNNER10') {
      promoApplied = true;
      renderCart();
      showToast('Kode promo RUNNER10 berhasil digunakan (10% OFF)!');
    } else {
      showToast('Kode promo tidak valid. Coba: RUNNER10');
    }
  });

  // Checkout Flow
  document.getElementById('openCheckoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return showToast('Tas belanja masih kosong!');
    document.getElementById('checkoutForm').style.display = 'flex';
    document.getElementById('orderSuccess').style.display = 'none';
    openModal('checkoutModal');
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName').value;
    const pay = document.getElementById('custPayment').value;
    const orderId = 'STX-' + Math.floor(100000 + Math.random() * 900000);

    document.getElementById('checkoutForm').style.display = 'none';
    document.getElementById('orderSuccess').style.display = 'flex';
    document.getElementById('orderReceiptText').textContent =
      `Terima kasih ${name}! Pesanan #${orderId} via ${pay} sedang diproses.`;

    cart = [];
    promoApplied = false;
    saveState();
    renderCart();
    lucide.createIcons();
  });

  document.getElementById('finishOrderBtn').addEventListener('click', closeAllDrawersAndModals);

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletterEmail').value = '';
    showToast('Terima kasih! Email kamu telah terdaftar.');
  });
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.colorName.toLowerCase().includes(q)
  );

  const wrap = document.getElementById('searchResults');
  if (list.length === 0) {
    wrap.innerHTML = `<div class="empty-state">Tidak ditemukan sepatu dengan kata kunci "${query}".</div>`;
    return;
  }

  wrap.innerHTML = list
    .map(
      (p) => `
      <div class="search-result-item" data-search-id="${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" />
        <div>
          <div style="font-weight:700">${p.name}</div>
          <div style="font-size:0.82rem;color:#66666e">${p.subtitle} · ${formatIDR(p.price)}</div>
        </div>
      </div>
    `
    )
    .join('');

  wrap.querySelectorAll('[data-search-id]').forEach((item) => {
    item.addEventListener('click', () => {
      closeAllDrawersAndModals();
      selectProduct(item.dataset.searchId, true);
    });
  });
}

/* ===== STRIDEX UPGRADE (tempel di PALING BAWAH script.js) ===== */
(() => {
document.addEventListener('DOMContentLoaded', init);

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (s) => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild; };
const IDR = (n) => 'Rp ' + n.toLocaleString('id-ID');
const ico = () => window.lucide && lucide.createIcons();
const SHIP = [{ id: 'reg', n: 'Reguler', eta: '3–5 hari', fee: 25000 }, { id: 'exp', n: 'Express', eta: '1–2 hari', fee: 45000 }, { id: 'same', n: 'Same Day', eta: 'Hari ini', fee: 75000 }];
const PAYS = ['QRIS Instant', 'Virtual Account BCA', 'Virtual Account Mandiri', 'Credit / Debit Card'];
const REV = [['Rizky A.', 'Bantalannya empuk banget, dipakai long run 21K tidak pegal.'], ['Salsa M.', 'Ringan dan adem, cocok untuk cuaca tropis.'], ['Dimas P.', 'Pengiriman cepat, ukuran pas sesuai size guide.']];
const info = { name: '', email: '', phone: '', address: '', city: '' };
let sel = { size: '42', qty: 1 }, ship = SHIP[0], pay = PAYS[0], step = 1, order = null, PP, CP;
const go = (x) => (location.hash = x);
const homeSync = () => { history.pushState(null, '', location.pathname + location.search); route(); };
const out = (p, i) => (p.name.length + i) % 7 === 0;

function init() {
  splash();
  // progress bar
  const bar = h('<div class="scroll-progress"></div>'); document.body.append(bar);
  addEventListener('scroll', () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`);
  // marquee
  $('#hero').after(h(`<div class="marquee"><div class="marquee-track">${'<span>ZOOMX ✦ LIGHTWEIGHT ✦ ALL-WEATHER ✦ FREE SHIPPING 1,5 JT+ ✦ </span>'.repeat(10)}</div></div>`));
  // 3D hero + parallax + magnetic
  if (matchMedia('(pointer: fine)').matches) {
    const hero = $('#hero'), hc = $('.hero-center');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      hc.style.transform = `perspective(1000px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
      $('#heroBgText').style.translate = `${-x * 40}px ${-y * 24}px`;
    });
    hero.addEventListener('mouseleave', () => { hc.style.transform = ''; $('#heroBgText').style.translate = ''; });
    $$('.hero .btn').forEach((b) => {
      b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`; });
      b.addEventListener('mouseleave', () => b.style.translate = '');
    });
    const grid = $('#collectionGrid');
    grid.addEventListener('mousemove', (e) => {
      const c = e.target.closest('.product-card'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-8px)`;
    });
    grid.addEventListener('mouseout', (e) => { const c = e.target.closest('.product-card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
  }
  // cart drawer: free-shipping bar + badge bump
  $('.drawer-footer').prepend(h('<div class="ship-bar"><span id="shipTxt"></span><div><i id="shipFill"></i></div></div>'));
  const rc = window.renderCart; let last = 0;
  window.renderCart = function () {
    rc();
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0), q = cart.reduce((s, i) => s + i.qty, 0);
    $('#shipTxt').textContent = sub >= 1500000 ? 'Selamat! Kamu dapat gratis ongkir Reguler.' : `Belanja ${IDR(1500000 - sub)} lagi untuk gratis ongkir`;
    $('#shipFill').style.width = Math.min(100, sub / 15000) + '%';
    if (q > last) anime({ targets: '#cartBadge', scale: [1.6, 1], duration: 500, easing: 'easeOutElastic(1,.5)' });
    last = q;
  };
  renderCart();
  // pages
  PP = h('<section class="page" id="productPage" data-lenis-prevent></section>');
  CP = h('<section class="page" id="checkoutPage" data-lenis-prevent></section>');
  document.body.append(PP, CP);
  bindPages();
  addEventListener('hashchange', route);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('.page.open')) location.hash = ''; });
  route();
}

function splash() {
  const s = h(`<div class="splash"><div><svg viewBox="0 0 28 16"><path d="M2 13L11.5 2L14 9L26 3L16 14H2Z"/></svg><div class="splash-brand">STRIDEX</div><div class="splash-bar"><i></i></div><div class="splash-count">0%</div></div></div>`);
  document.body.append(s); document.body.style.overflow = 'hidden';
  const c = { v: 0 };
  anime({ targets: '.splash path', strokeDashoffset: [140, 0], fill: ['rgba(255,255,255,0)', 'rgba(255,255,255,1)'], duration: 1600, easing: 'easeInOutSine' });
  anime({ targets: c, v: 100, round: 1, duration: 2000, easing: 'easeInOutQuad',
    update: () => { $('.splash-bar i').style.width = c.v + '%'; $('.splash-count').textContent = c.v + '%'; },
    complete: () => anime({ targets: s, translateY: '-100%', duration: 900, delay: 250, easing: 'easeInOutExpo',
      begin: () => anime({ targets: ['.reveal-hero', '#heroShoeImg'], translateY: [50, 0], opacity: [0, 1], delay: anime.stagger(140, { start: 500 }), duration: 1000, easing: 'easeOutExpo' }),
      complete: () => { s.remove(); document.body.style.overflow = ''; } }) });
}

function route() {
  const m = location.hash.match(/^#\/(product|checkout)(?:\/(.+))?/), cur = $('.page.open');
  let t = null;
  if (m && m[1] === 'product') { const p = PRODUCTS.find((x) => x.id === m[2]); if (p) { renderProduct(p); t = PP; } }
  else if (m && m[1] === 'checkout') { step = order && !cart.length ? 4 : 1; renderCheckout(); t = CP; }
  if (cur && cur !== t) cur.classList.remove('open');
  if (t) {
    closeAllDrawersAndModals(); t.classList.add('open'); t.scrollTop = 0; document.body.classList.add('in-page');
    window.lenis && lenis.stop(); stagger(t);
  } else { document.body.classList.remove('in-page'); window.lenis && lenis.start(); }
}
const stagger = (r) => anime({ targets: $$('.stagger', r), translateY: [28, 0], opacity: [0, 1], delay: anime.stagger(70, { start: 150 }), duration: 800, easing: 'easeOutExpo' });

/* ---------- PRODUCT PAGE ---------- */
function renderProduct(p) {
  sel = { size: ['42', ...SIZES].find((s) => !out(p, SIZES.indexOf(s))), qty: 1 };
  PP.dataset.id = p.id;
  PP.innerHTML = `<button class="back-btn" data-back><i data-lucide="arrow-left"></i> Kembali</button>
  <div class="pp-grid"><div class="stagger">
    <div class="pp-stage" id="ppStage" style="--g:${p.heroGradient}"><span class="bgt">${p.bgText}</span><img class="pp-img" id="ppImg" src="${p.images[0]}" alt="${p.name}" draggable="false"><span class="pp-hint">Gerakkan kursor / sentuh untuk memutar 3D</span></div>
    <div class="pp-thumbs">${p.images.map((s, i) => `<button class="${i ? '' : 'active'}" data-src="${s}"><img src="${s}" alt=""></button>`).join('')}</div></div>
  <div class="pp-info">
    <div class="breadcrumb stagger">Beranda / ${p.category} / ${p.name}</div>
    <h1 class="pp-title stagger">${p.name}</h1>
    <p class="muted stagger">${p.subtitle} · ★ ${p.rating} · ${p.colorName}</p>
    <div class="pp-price stagger">${IDR(p.price)}</div>
    <p class="muted stagger">${p.description}</p>
    <div class="stagger"><div class="detail-block-header"><span>Pilih ukuran (EU)</span><button class="text-link" data-sg>Panduan ukuran</button></div>
      <div class="size-grid">${SIZES.map((s, i) => `<button class="size-btn ${s === sel.size ? 'active' : ''}" data-size="${s}" ${out(p, i) ? 'disabled' : ''}>EU ${s}</button>`).join('')}</div></div>
    <div class="pp-buy stagger"><div class="qty-control"><button data-q="-1">−</button><span id="ppQty">1</span><button data-q="1">+</button></div>
      <button class="btn btn-dark" id="ppAdd"><i data-lucide="shopping-bag"></i> Tambah ke Tas</button>
      <button class="btn btn-outline" id="ppBuy">Beli Sekarang</button>
      <button class="wishlist-toggle ${wishlist.includes(p.id) ? 'active' : ''}" id="ppWish"><i data-lucide="heart"></i></button></div>
    <div class="stagger"><div class="tabs"><button class="on" data-tab="0">Deskripsi</button><button data-tab="1">Spesifikasi</button><button data-tab="2">Ulasan</button></div>
      <div class="tab-body on" style="padding-top:.8rem">${p.description} Gratis tukar ukuran 30 hari.</div>
      <div class="tab-body" style="padding-top:.8rem">${p.specs}</div>
      <div class="tab-body" style="padding-top:.8rem">${REV.map((r) => `<div class="rev"><b>${r[0]}</b> ★★★★★<br>${r[1]}</div>`).join('')}</div></div>
  </div></div>
  <div class="rel"><h3 class="section-title" style="font-size:1.6rem">Kamu mungkin suka</h3><div class="rel-grid">${PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3).map((x) => `<div class="rel-card" data-rel="${x.id}"><img src="${x.images[0]}" alt="${x.name}"><b>${x.name}</b><div class="muted">${IDR(x.price)}</div></div>`).join('')}</div></div>`;
  ico();
  const st = $('#ppStage'), im = $('#ppImg');
  st.onpointermove = (e) => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; im.style.transform = `rotateY(${x * 40}deg) rotateX(${-y * 24}deg) scale(1.04)`; };
  st.onpointerleave = () => im.style.transform = '';
  document.documentElement.style.setProperty('--accent', p.accent);
}

/* ---------- CHECKOUT PAGE ---------- */
const tot = () => {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0), disc = promoApplied ? Math.round(sub * .1) : 0;
  const fee = !cart.length ? 0 : sub >= 1500000 && ship.id === 'reg' ? 0 : ship.fee;
  return { sub, disc, fee, total: sub - disc + fee };
};
const qr = () => {
  let c = ''; for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue; if (Math.random() > .5) c += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  const f = (x, y) => `<path d="M${x} ${y}h7v7h-7z"/><path fill="#fff" d="M${x + 1} ${y + 1}h5v5h-5z"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
  return `<svg viewBox="0 0 21 21" class="qr" fill="#111">${c}${f(0, 0)}${f(14, 0)}${f(0, 14)}</svg>`;
};
function renderCheckout(anim) {
  if (step === 4 && order) {
    CP.innerHTML = `<div class="ok"><i data-lucide="check-circle-2"></i><h1 class="co-title" style="margin:0">Pesanan Berhasil!</h1>
      <p class="muted">Terima kasih ${order.name}! Pesanan <b>#${order.id}</b> (${order.count} item) via ${order.pay} sedang diproses. Estimasi tiba ${order.eta} (${order.ship}).</p>
      <div class="pp-price">${IDR(order.total)}</div><button class="btn btn-dark" data-home>Lanjut Belanja</button></div>`;
    ico(); anime({ targets: '.ok svg', scale: [0, 1], rotate: [-90, 0], duration: 900, easing: 'easeOutElastic(1,.6)' }); return;
  }
  if (!cart.length) { CP.innerHTML = `<div class="ok"><h1 class="co-title" style="margin:0">Tas masih kosong</h1><button class="btn btn-dark" data-home>Cari Sepatu</button></div>`; return; }
  const T = tot();
  const steps = ['Tas', 'Pengiriman', 'Pembayaran'].map((t, i) => `<div class="st ${step === i + 1 ? 'on' : ''} ${step > i + 1 ? 'done' : ''}"><b>${step > i + 1 ? '✓' : i + 1}</b><span>${t}</span></div>`).join('<i class="line"></i>');
  let main = '';
  if (step === 1) main = cart.map((i) => `<div class="co-item"><img src="${i.image}" alt=""><div class="grow"><b>${i.name}</b><small>${i.accent}</small><div class="co-row"><select data-rs="${i.key}">${SIZES.map((s) => `<option ${s === i.size ? 'selected' : ''} value="${s}">EU ${s}</option>`).join('')}</select><div class="qty-control"><button data-dec="${i.key}">−</button><span>${i.qty}</span><button data-inc="${i.key}">+</button></div></div></div><div class="co-end"><b>${IDR(i.price * i.qty)}</b><button class="remove-btn" data-rem="${i.key}">Hapus</button></div></div>`).join('') + `<button class="btn btn-dark" data-go="2">Lanjut ke Pengiriman</button>`;
  if (step === 2) main = `<div class="checkout-form">
    <div class="form-group"><label>Nama Lengkap</label><input data-f="name" value="${info.name}" placeholder="Nama lengkap"></div>
    <div class="form-row"><div class="form-group"><label>Email</label><input data-f="email" type="email" value="${info.email}" placeholder="nama@email.com"></div><div class="form-group"><label>No. WhatsApp</label><input data-f="phone" value="${info.phone}" placeholder="0812xxxxxxxx"></div></div>
    <div class="form-group"><label>Alamat</label><textarea data-f="address" rows="2" placeholder="Jl. Contoh No. 123">${info.address}</textarea></div>
    <div class="form-group"><label>Kota / Kode Pos</label><input data-f="city" value="${info.city}" placeholder="Bandung, 40115"></div></div>
    <h3>Metode Pengiriman</h3>${SHIP.map((s) => `<div class="opt ${ship.id === s.id ? 'on' : ''}" data-ship="${s.id}"><div><b>${s.n}</b><small>Estimasi ${s.eta}</small></div><b>${s.id === 'reg' && T.sub >= 1500000 ? 'GRATIS' : IDR(s.fee)}</b></div>`).join('')}
    <div class="co-btns"><button class="btn btn-outline" data-go="1">Kembali</button><button class="btn btn-dark" data-go="3">Lanjut ke Pembayaran</button></div>`;
  if (step === 3) main = `<h3>Metode Pembayaran</h3>${PAYS.map((m) => `<div class="opt ${pay === m ? 'on' : ''}" data-pay="${m}"><b>${m}</b></div>`).join('')}
    <div class="pay-card">${pay.startsWith('QRIS') ? `${qr()}<small>Scan dengan e-wallet / m-banking</small>` : pay.startsWith('Virtual') ? `<small>Nomor Virtual Account</small><b style="font-size:1.4rem;letter-spacing:.08em">8808 ${Math.floor(1e11 + Math.random() * 9e11)}</b>` : `<input placeholder="Nomor kartu" style="width:100%"><input placeholder="MM/YY   CVV" style="width:100%">`}</div>
    <div class="co-btns"><button class="btn btn-outline" data-go="2">Kembali</button><button class="btn btn-dark" id="placeOrder">Bayar ${IDR(T.total)}</button></div>`;
  CP.innerHTML = `<button class="back-btn" data-back><i data-lucide="arrow-left"></i> Lanjut Belanja</button><h1 class="co-title">Checkout</h1><div class="stepper">${steps}</div>
  <div class="co-grid"><div class="co-main">${main}</div><aside class="co-sum"><h3>Ringkasan</h3>
    ${cart.map((i) => `<div class="row"><span>${i.name} · EU ${i.size} ×${i.qty}</span><span>${IDR(i.price * i.qty)}</span></div>`).join('')}
    <div class="promo-row"><input id="coPromoIn" placeholder="Kode promo (RUNNER10)"><button class="btn btn-outline" id="coPromo">Pakai</button></div>
    <div class="row"><span>Subtotal</span><span>${IDR(T.sub)}</span></div>${T.disc ? `<div class="row"><span>Diskon 10%</span><span>-${IDR(T.disc)}</span></div>` : ''}
    <div class="row"><span>Ongkir</span><span>${T.fee ? IDR(T.fee) : 'GRATIS'}</span></div><div class="row tot"><span>Total</span><span>${IDR(T.total)}</span></div></aside></div>`;
  ico();
  if (anim) anime({ targets: '.co-main > *', translateY: [24, 0], opacity: [0, 1], delay: anime.stagger(60), duration: 600, easing: 'easeOutExpo' });
}
function confetti() {
  const cols = ['#e63973', '#f59e0b', '#2563eb', '#10b981', '#111113'];
  for (let i = 0; i < 80; i++) {
    const d = document.createElement('i'); d.className = 'cf'; d.style.cssText = `background:${cols[i % 5]};left:50%;top:35%`; document.body.append(d);
    anime({ targets: d, translateX: (Math.random() - .5) * 1000, translateY: [-100, 350 + Math.random() * 400], rotate: Math.random() * 900, opacity: [1, 0], duration: 1800 + Math.random() * 1400, easing: 'easeOutCubic', complete: () => d.remove() });
  }
}

/* ---------- EVENTS ---------- */
function bindPages() {
  document.addEventListener('click', (e) => {
    const t = e.target, c = (s) => t.closest(s);
    let b;
    if ((b = c('.product-card'))) { e.stopImmediatePropagation(); return go('#/product/' + b.dataset.id); }
    if ((b = c('[data-search-id]'))) { e.stopImmediatePropagation(); closeAllDrawersAndModals(); return go('#/product/' + b.dataset.searchId); }
    if (c('#openCheckoutBtn') && cart.length) { e.stopImmediatePropagation(); closeAllDrawersAndModals(); return go('#/checkout'); }
    if (c('a[href="#detail"]')) { e.preventDefault(); e.stopImmediatePropagation(); return go('#/product/' + activeProductId); }
    if (c('a[href^="#"]:not([href^="#/"])') && $('.page.open')) homeSync();
  }, true);

  const upd = () => { saveState(); renderCart(); renderCheckout(); };
  const valid = () => {
    const ok = Object.values(info).every((v) => v.trim()) && /\S+@\S+\.\S+/.test(info.email);
    if (!ok) { showToast('Lengkapi data pengiriman dengan benar'); $$('[data-f]', CP).forEach((i) => i.classList.toggle('err', !i.value.trim())); anime({ targets: '.co-main', translateX: [-8, 8, -6, 6, 0], duration: 400 }); }
    return ok;
  };
  CP.addEventListener('input', (e) => { const f = e.target.dataset.f; if (f) { info[f] = e.target.value; e.target.classList.remove('err'); } });
  CP.addEventListener('change', (e) => {
    const k = e.target.dataset.rs; if (!k) return;
    const it = cart.find((i) => i.key === k), nk = `${it.id}-${e.target.value}-${it.accent}`, dup = cart.find((i) => i.key === nk);
    if (dup) { dup.qty += it.qty; cart = cart.filter((i) => i !== it); } else { it.size = e.target.value; it.key = nk; }
    upd();
  });
  CP.addEventListener('click', (e) => {
    const c = (s) => e.target.closest(s); let b;
    if (c('[data-back]') || c('[data-home]')) location.hash = '';
    else if ((b = c('[data-inc]'))) { const it = cart.find((i) => i.key === b.dataset.inc); if (it) it.qty++; upd(); }
    else if ((b = c('[data-dec]'))) { const k = b.dataset.dec, it = cart.find((i) => i.key === k); if (it && it.qty > 1) it.qty--; else cart = cart.filter((i) => i.key !== k); upd(); }
    else if ((b = c('[data-rem]'))) { cart = cart.filter((i) => i.key !== b.dataset.rem); upd(); }
    else if ((b = c('[data-ship]'))) { ship = SHIP.find((s) => s.id === b.dataset.ship); renderCheckout(); }
    else if ((b = c('[data-pay]'))) { pay = b.dataset.pay; renderCheckout(); }
    else if ((b = c('[data-go]'))) { const n = +b.dataset.go; if (n === 3 && !valid()) return; step = n; renderCheckout(true); CP.scrollTop = 0; }
    else if (c('#coPromo')) { if ($('#coPromoIn').value.trim().toUpperCase() === 'RUNNER10') { promoApplied = true; renderCart(); renderCheckout(); showToast('Promo RUNNER10 aktif (10% OFF)'); } else showToast('Kode promo tidak valid'); }
    else if ((b = c('#placeOrder'))) {
      b.disabled = true; b.textContent = 'Memproses pembayaran…';
      setTimeout(() => {
        const T = tot(); order = { id: 'STX-' + Math.floor(1e5 + Math.random() * 9e5), name: info.name, pay, total: T.total, eta: ship.eta, ship: ship.n, count: cart.reduce((s, i) => s + i.qty, 0) };
        cart = []; promoApplied = false; saveState(); renderCart(); step = 4; renderCheckout(); confetti();
      }, 1500);
    }
  });
  PP.addEventListener('click', (e) => {
    const c = (s) => e.target.closest(s), p = PRODUCTS.find((x) => x.id === PP.dataset.id); let b;
    if (c('[data-back]')) location.hash = '';
    else if ((b = c('[data-src]'))) { $('#ppImg').src = b.dataset.src; $$('.pp-thumbs button').forEach((x) => x.classList.toggle('active', x === b)); anime({ targets: '#ppImg', opacity: [0, 1], scale: [.9, 1], duration: 500, easing: 'easeOutExpo' }); }
    else if ((b = c('[data-size]'))) { sel.size = b.dataset.size; $$('.size-btn', PP).forEach((x) => x.classList.toggle('active', x === b)); }
    else if ((b = c('[data-q]'))) { sel.qty = Math.max(1, Math.min(9, sel.qty + +b.dataset.q)); $('#ppQty').textContent = sel.qty; }
    else if ((b = c('[data-tab]'))) { $$('.tabs button', PP).forEach((x) => x.classList.toggle('on', x === b)); $$('.tab-body', PP).forEach((x, i) => x.classList.toggle('on', i == b.dataset.tab)); }
    else if ((b = c('[data-rel]'))) go('#/product/' + b.dataset.rel);
    else if (c('[data-sg]')) openModal('sizeGuideModal');
    else if (c('#ppWish')) { toggleWishlist(p.id); $('#ppWish').classList.toggle('active', wishlist.includes(p.id)); }
    else if (c('#ppAdd') || c('#ppBuy')) {
      addToCart(p, sel.size);
      const it = cart.find((i) => i.key === `${p.id}-${sel.size}-Original`); if (it && sel.qty > 1) { it.qty += sel.qty - 1; saveState(); renderCart(); }
      if (c('#ppBuy')) go('#/checkout'); else anime({ targets: '#cartBadge', scale: [1.8, 1], duration: 600 });
    }
  });
}
})();
