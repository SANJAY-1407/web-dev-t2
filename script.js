/* ==========================================================================
   HomeMart – Furniture & Decor E-Commerce Platform (Frontend Demo)
   Project ID: WD-EC-004 | Data Alcott Systems | Coimbatore, Tamil Nadu
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'homemart_cart_v1',
    WISHLIST: 'homemart_wishlist_v1',
    ORDERS: 'homemart_orders_v1',
    REVIEWS: 'homemart_reviews_v1',
    RECENT: 'homemart_recent_v1',
    USERS: 'homemart_users_v1',
    SESSION: 'homemart_session_v1',
    THEME: 'homemart_theme_v1'
  };

  // ==================== 24 REALISTIC FURNITURE PRODUCTS ====================
  const PRODUCTS = [
    { id: 1, name: 'Royal Comfort 3-Seater Sofa', category: 'Living Room', subcategory: 'Sofas & Sectionals', price: 32999, oldPrice: 42999, rating: 4.8, reviewsCount: 124, material: 'Fabric & Wood', color: 'Beige Cream', brand: 'HomeMart Signature', dimensions: '210 x 88 x 82 cm', weight: '54 kg', stock: 'In Stock', tags: ['featured', 'bestseller'], image: 'assets/images/sofa.svg', gallery: ['assets/images/sofa.svg', 'assets/images/hero-living.svg', 'assets/images/chair.svg'], desc: 'Plush high-resilience foam cushioning wrapped in breathable Belgian linen over a kiln-dried solid teak frame.' },
    { id: 2, name: 'Classic Wooden Coffee Table', category: 'Living Room', subcategory: 'Coffee Tables', price: 8499, oldPrice: 11499, rating: 4.7, reviewsCount: 89, material: 'Sheesham Wood', color: 'Walnut Brown', brand: 'Coimbatore Craft', dimensions: '110 x 60 x 42 cm', weight: '22 kg', stock: 'In Stock', tags: ['featured', 'bestseller'], image: 'assets/images/coffee-table.svg', gallery: ['assets/images/coffee-table.svg', 'assets/images/sofa.svg'], desc: 'Hand-rubbed Sheesham wood coffee table with a lower magazine shelf and chamfered edges.' },
    { id: 3, name: 'Modern King Size Bed', category: 'Bedroom', subcategory: 'Beds & Headboards', price: 28999, oldPrice: 36999, rating: 4.9, reviewsCount: 156, material: 'Solid Teak Wood', color: 'Honey Teak', brand: 'HomeMart Signature', dimensions: '215 x 190 x 105 cm', weight: '82 kg', stock: 'In Stock', tags: ['featured', 'bestseller', 'trending'], image: 'assets/images/bed.svg', gallery: ['assets/images/bed.svg', 'assets/images/nightstand.svg'], desc: 'Spacious king-size platform bed with hydraulic under-bed storage and cushioned headboard.' },
    { id: 4, name: 'Premium 4-Door Wardrobe', category: 'Bedroom', subcategory: 'Wardrobes', price: 35999, oldPrice: 44999, rating: 4.8, reviewsCount: 72, material: 'Engineered Wood', color: 'Walnut Brown', brand: 'Alcott Heritage', dimensions: '180 x 58 x 210 cm', weight: '118 kg', stock: 'In Stock', tags: ['featured', 'new'], image: 'assets/images/wardrobe.svg', gallery: ['assets/images/wardrobe.svg', 'assets/images/bed.svg'], desc: 'Four-door wardrobe featuring full-length hanging bays, lockable jewelry drawer, and soft-close hinges.' },
    { id: 5, name: 'Elegant Dining Table Set', category: 'Dining & Kitchen', subcategory: 'Dining Tables', price: 24999, oldPrice: 31999, rating: 4.8, reviewsCount: 108, material: 'Solid Teak Wood', color: 'Honey Teak', brand: 'Coimbatore Craft', dimensions: '150 x 90 x 76 cm', weight: '68 kg', stock: 'In Stock', tags: ['featured', 'bestseller'], image: 'assets/images/dining-set.svg', gallery: ['assets/images/dining-set.svg', 'assets/images/chair.svg'], desc: '6-seater solid teakwood dining set with ergonomic slatted chairs and stain-resistant matte polish.' },
    { id: 6, name: 'Ergonomic Office Chair', category: 'Office & Decor', subcategory: 'Office Chairs', price: 9499, oldPrice: 12999, rating: 4.7, reviewsCount: 142, material: 'Metal & Mesh', color: 'Charcoal Grey', brand: 'UrbanNest', dimensions: '64 x 62 x 118 cm', weight: '16 kg', stock: 'In Stock', tags: ['featured', 'trending'], image: 'assets/images/office-chair.svg', gallery: ['assets/images/office-chair.svg', 'assets/images/desk.svg'], desc: 'Breathable Korean mesh backrest, adjustable lumbar support, 3D armrests, and class-4 hydraulic lift.' },
    { id: 7, name: 'Wooden Study Desk', category: 'Office & Decor', subcategory: 'Desks & Workstations', price: 7999, oldPrice: 10999, rating: 4.6, reviewsCount: 95, material: 'Sheesham Wood', color: 'Walnut Brown', brand: 'Alcott Heritage', dimensions: '120 x 60 x 75 cm', weight: '28 kg', stock: 'In Stock', tags: ['featured', 'new'], image: 'assets/images/desk.svg', gallery: ['assets/images/desk.svg', 'assets/images/office-chair.svg'], desc: 'Compact home-office desk with dual utility drawers and concealed cable-management grommet.' },
    { id: 8, name: 'Luxury Recliner Chair', category: 'Living Room', subcategory: 'Accent Chairs', price: 18999, oldPrice: 24999, rating: 4.9, reviewsCount: 64, material: 'Leatherette', color: 'Walnut Brown', brand: 'HomeMart Signature', dimensions: '92 x 96 x 102 cm', weight: '42 kg', stock: 'In Stock', tags: ['featured', 'trending'], image: 'assets/images/chair.svg', gallery: ['assets/images/chair.svg', 'assets/images/sofa.svg'], desc: 'Smooth 150-degree manual recline with pocket-spring seating and supple vegan leather upholstery.' },
    { id: 9, name: 'Modern TV Entertainment Unit', category: 'Living Room', subcategory: 'TV Units', price: 14999, oldPrice: 19999, rating: 4.7, reviewsCount: 83, material: 'Engineered Wood', color: 'Walnut Brown', brand: 'UrbanNest', dimensions: '165 x 42 x 52 cm', weight: '38 kg', stock: 'In Stock', tags: ['new', 'trending'], image: 'assets/images/tv-unit.svg', gallery: ['assets/images/tv-unit.svg', 'assets/images/bookshelf.svg'], desc: 'Supports up to 65-inch TVs with two closed cabinets and open media console shelves.' },
    { id: 10, name: 'Designer Bedside Table', category: 'Bedroom', subcategory: 'Nightstands', price: 4499, oldPrice: 6499, rating: 4.6, reviewsCount: 51, material: 'Sheesham Wood', color: 'Honey Teak', brand: 'Coimbatore Craft', dimensions: '48 x 40 x 54 cm', weight: '14 kg', stock: 'In Stock', tags: ['bestseller'], image: 'assets/images/nightstand.svg', gallery: ['assets/images/nightstand.svg', 'assets/images/bed.svg'], desc: 'Two-drawer solid wood nightstand with brass knobs and smooth telescopic channels.' },
    { id: 11, name: 'Madurai Teak Bookshelf', category: 'Living Room', subcategory: 'Bookshelves', price: 12499, oldPrice: 15999, rating: 4.8, reviewsCount: 47, material: 'Solid Teak Wood', color: 'Honey Teak', brand: 'Coimbatore Craft', dimensions: '85 x 35 x 175 cm', weight: '36 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/bookshelf.svg', gallery: ['assets/images/bookshelf.svg'], desc: '5-tier open display bookcase crafted from seasoned Madurai teak.' },
    { id: 12, name: 'L-Shape Sectional Sofa', category: 'Living Room', subcategory: 'Sofas & Sectionals', price: 44999, oldPrice: 54999, rating: 4.9, reviewsCount: 68, material: 'Fabric & Wood', color: 'Charcoal Grey', brand: 'HomeMart Signature', dimensions: '275 x 165 x 84 cm', weight: '88 kg', stock: 'In Stock', tags: ['trending'], image: 'assets/images/sofa.svg', gallery: ['assets/images/sofa.svg'], desc: 'Generous 5-seater L-shape lounger ideal for modern family living rooms.' },
    { id: 13, name: 'Upholstered Queen Bed', category: 'Bedroom', subcategory: 'Beds & Headboards', price: 23999, oldPrice: 29999, rating: 4.7, reviewsCount: 54, material: 'Fabric & Wood', color: 'Beige Cream', brand: 'UrbanNest', dimensions: '208 x 162 x 102 cm', weight: '70 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/bed.svg', gallery: ['assets/images/bed.svg'], desc: 'Tufted linen headboard paired with sturdy pinewood slats.' },
    { id: 14, name: '6-Drawer Heritage Dresser', category: 'Bedroom', subcategory: 'Dressers', price: 16999, oldPrice: 21499, rating: 4.6, reviewsCount: 39, material: 'Sheesham Wood', color: 'Walnut Brown', brand: 'Alcott Heritage', dimensions: '130 x 45 x 82 cm', weight: '49 kg', stock: 'In Stock', tags: ['bestseller'], image: 'assets/images/nightstand.svg', gallery: ['assets/images/nightstand.svg'], desc: 'Wide chest of six deep drawers for organized bedroom storage.' },
    { id: 15, name: 'Orthopedic Memory Mattress', category: 'Bedroom', subcategory: 'Mattresses', price: 13499, oldPrice: 17999, rating: 4.8, reviewsCount: 112, material: 'Fabric & Wood', color: 'Ivory White', brand: 'UrbanNest', dimensions: '198 x 182 x 20 cm', weight: '26 kg', stock: 'In Stock', tags: ['bestseller'], image: 'assets/images/bed.svg', gallery: ['assets/images/bed.svg'], desc: '8-inch dual-layer memory foam & high-density HR spine-support mattress.' },
    { id: 16, name: 'Teakwood Dining Chairs (Set of 2)', category: 'Dining & Kitchen', subcategory: 'Dining Chairs', price: 7499, oldPrice: 9999, rating: 4.7, reviewsCount: 44, material: 'Solid Teak Wood', color: 'Honey Teak', brand: 'Coimbatore Craft', dimensions: '46 x 48 x 92 cm', weight: '14 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/chair.svg', gallery: ['assets/images/chair.svg'], desc: 'Curved ergonomic backrest dining chairs with upholstered seat pads.' },
    { id: 17, name: 'Chef’s Kitchen Island Cart', category: 'Dining & Kitchen', subcategory: 'Kitchen Islands', price: 15999, oldPrice: 20499, rating: 4.6, reviewsCount: 28, material: 'Solid Teak Wood', color: 'Ivory White', brand: 'Alcott Heritage', dimensions: '115 x 55 x 90 cm', weight: '39 kg', stock: 'In Stock', tags: ['trending'], image: 'assets/images/coffee-table.svg', gallery: ['assets/images/coffee-table.svg'], desc: 'Butcher-block top with towel rack, spice shelves, and lockable caster wheels.' },
    { id: 18, name: 'Oak Counter Bar Stool', category: 'Dining & Kitchen', subcategory: 'Bar Stools', price: 4999, oldPrice: 6999, rating: 4.5, reviewsCount: 33, material: 'Metal & Mesh', color: 'Walnut Brown', brand: 'UrbanNest', dimensions: '42 x 42 x 74 cm', weight: '8 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/office-chair.svg', gallery: ['assets/images/office-chair.svg'], desc: 'Swivel counter-height bar stool with footrest ring.' },
    { id: 19, name: 'Sheesham Crockery Sideboard', category: 'Dining & Kitchen', subcategory: 'Sideboards', price: 19999, oldPrice: 25999, rating: 4.8, reviewsCount: 41, material: 'Sheesham Wood', color: 'Walnut Brown', brand: 'HomeMart Signature', dimensions: '145 x 45 x 85 cm', weight: '56 kg', stock: 'In Stock', tags: ['bestseller'], image: 'assets/images/tv-unit.svg', gallery: ['assets/images/tv-unit.svg'], desc: 'Spacious buffet cabinet for dinnerware, glassware, and table linens.' },
    { id: 20, name: 'Executive L-Desk Workstation', category: 'Office & Decor', subcategory: 'Desks & Workstations', price: 17499, oldPrice: 22999, rating: 4.7, reviewsCount: 52, material: 'Engineered Wood', color: 'Walnut Brown', brand: 'UrbanNest', dimensions: '150 x 140 x 75 cm', weight: '48 kg', stock: 'In Stock', tags: ['trending'], image: 'assets/images/desk.svg', gallery: ['assets/images/desk.svg'], desc: 'Corner executive desk with CPU bay and lockable pedestal.' },
    { id: 21, name: 'Brass & Linen Floor Lamp', category: 'Office & Decor', subcategory: 'Lamps & Lighting', price: 3999, oldPrice: 5499, rating: 4.8, reviewsCount: 67, material: 'Metal & Mesh', color: 'Beige Cream', brand: 'HomeMart Signature', dimensions: '38 x 38 x 155 cm', weight: '6 kg', stock: 'In Stock', tags: ['new', 'trending'], image: 'assets/images/decor-lamp.svg', gallery: ['assets/images/decor-lamp.svg'], desc: 'Warm ambient standing lamp with antique brass stem and drum shade.' },
    { id: 22, name: 'Handwoven Jute & Wool Rug', category: 'Office & Decor', subcategory: 'Rugs & Carpets', price: 4299, oldPrice: 5999, rating: 4.6, reviewsCount: 38, material: 'Fabric & Wood', color: 'Beige Cream', brand: 'Coimbatore Craft', dimensions: '180 x 120 x 1.5 cm', weight: '5 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/coffee-table.svg', gallery: ['assets/images/coffee-table.svg'], desc: 'Artisan-braided natural fiber area rug for living and study rooms.' },
    { id: 23, name: 'Carved Rosewood Wall Art', category: 'Office & Decor', subcategory: 'Wall Decor', price: 3499, oldPrice: 4999, rating: 4.9, reviewsCount: 45, material: 'Solid Teak Wood', color: 'Walnut Brown', brand: 'Alcott Heritage', dimensions: '90 x 4 x 60 cm', weight: '7 kg', stock: 'In Stock', tags: ['bestseller'], image: 'assets/images/bookshelf.svg', gallery: ['assets/images/bookshelf.svg'], desc: 'Geometric hand-carved wooden wall relief inspired by Chettinad motifs.' },
    { id: 24, name: 'Marble-Top Accent Side Table', category: 'Living Room', subcategory: 'Coffee Tables', price: 6499, oldPrice: 8999, rating: 4.7, reviewsCount: 29, material: 'Metal & Mesh', color: 'Ivory White', brand: 'HomeMart Signature', dimensions: '50 x 50 x 56 cm', weight: '13 kg', stock: 'In Stock', tags: ['new'], image: 'assets/images/nightstand.svg', gallery: ['assets/images/nightstand.svg'], desc: 'Round engineered marble top with brushed gold frame.' }
  ];

  const SAMPLE_ADDRESSES = [
    { name: 'Karthik Raj', email: 'karthik@example.com', phone: '+91 98422 12345', house: 'No. 42, Lotus Residency', street: 'DB Road, RS Puram', city: 'Coimbatore', state: 'Tamil Nadu', pin: '641002' },
    { name: 'Priya Lakshmi', email: 'priya@example.com', phone: '+91 98401 44556', house: '18B, Kaveri Apartments', street: '2nd Avenue, Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', pin: '600040' },
    { name: 'Aravind Kumar', email: 'aravind@example.com', phone: '+91 98421 77889', house: 'Plot 12, Vaigai Enclave', street: '80 Feet Road, KK Nagar', city: 'Madurai', state: 'Tamil Nadu', pin: '625020' },
    { name: 'Divya Srinivasan', email: 'divya@example.com', phone: '+91 98427 33221', house: '7/4, Kurinji Villa', street: 'Fairlands Main Road', city: 'Salem', state: 'Tamil Nadu', pin: '636016' }
  ];

  // ==================== STATE ====================
  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const saveJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

  let cart = loadJSON(STORAGE_KEYS.CART, []);
  let wishlist = loadJSON(STORAGE_KEYS.WISHLIST, [1, 3]);
  let orders = loadJSON(STORAGE_KEYS.ORDERS, [
    { id: 'HM-2026-1042', date: '2026-12-01', customer: 'Karthik Raj', total: 32999, statusIdx: 4, delivery: 'Standard Delivery', payment: 'UPI', items: [{ id: 1, name: 'Royal Comfort 3-Seater Sofa', qty: 1, price: 32999 }] },
    { id: 'HM-2026-1088', date: '2026-12-05', customer: 'Priya Lakshmi', total: 24999, statusIdx: 2, delivery: 'Express Delivery', payment: 'Credit Card', items: [{ id: 5, name: 'Elegant Dining Table Set', qty: 1, price: 24999 }] }
  ]);
  let reviews = loadJSON(STORAGE_KEYS.REVIEWS, [
    { id: 'r1', productId: 1, name: 'Karthik Raj', rating: 5, date: '2026-11-20', text: 'Excellent quality sofa. The design looks beautiful in my living room.' },
    { id: 'r2', productId: 3, name: 'Priya Lakshmi', rating: 5, date: '2026-11-25', text: 'Very comfortable furniture and excellent customer service.' },
    { id: 'r3', productId: 5, name: 'Aravind Kumar', rating: 5, date: '2026-12-02', text: 'Good quality wooden dining table. Worth the price.' }
  ]);
  let recentIds = loadJSON(STORAGE_KEYS.RECENT, [1, 3, 5]);
  let users = loadJSON(STORAGE_KEYS.USERS, [
    { name: 'Karthik Raj', email: 'admin@homemart.com', phone: '+91 98422 12345', password: 'admin123', city: 'Coimbatore, Tamil Nadu' },
    { name: 'Karthik Raj', email: 'karthik@example.com', phone: '+91 98422 12345', password: 'admin123', city: 'Coimbatore, Tamil Nadu' }
  ]);
  let sessionUser = loadJSON(STORAGE_KEYS.SESSION, null);
  let compareIds = [];
  let appliedCoupon = null;
  let currentProductId = 1;
  let selectedCollection = 'bestseller';

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function toast(msg, isErr = false) {
    const el = document.createElement('div');
    el.className = `toast ${isErr ? 'error' : ''}`;
    el.textContent = msg;
    $('#toast-container').appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function discountPct(p) {
    return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  }

  function updateHeaderBadges() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    $('#cart-count').textContent = totalQty;
    $('#wishlist-count').textContent = wishlist.length;
    $('#compare-count').textContent = compareIds.length;
    $('#compare-count').classList.toggle('hidden', compareIds.length === 0);
    $('#header-account-label').textContent = sessionUser ? sessionUser.name.split(' ')[0] : 'Login';
  }

  // ==================== ROUTING ====================
  function navigate(route) {
    $$('.page-view').forEach((v) => v.classList.toggle('active', v.id === `view-${route}`));
    $$('.nav-link').forEach((l) => l.classList.toggle('active', l.dataset.route === route));
    $('#mobile-drawer').classList.remove('open');
    $('#mobile-drawer-backdrop').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (route === 'home') renderHome();
    else if (route === 'shop') renderShop();
    else if (route === 'product') renderProductDetail(currentProductId);
    else if (route === 'cart') renderCart();
    else if (route === 'checkout') renderCheckout();
    else if (route === 'wishlist') renderWishlist();
    else if (route === 'account') renderAccount('profile');
    else if (route === 'tracking') renderTracking();
  }

  // ==================== PRODUCT CARD HTML ====================
  function productCardHTML(p) {
    const isWished = wishlist.includes(p.id);
    const pct = discountPct(p);
    return `
      <article class="product-card">
        <div class="product-img-wrap" data-view-product="${p.id}">
          <span class="discount-pill">-${pct}%</span>
          <button type="button" class="wish-float ${isWished ? 'active' : ''}" data-toggle-wish="${p.id}" aria-label="Wishlist">
            <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <img src="${p.image}" alt="${esc(p.name)}" />
        </div>
        <div class="product-body">
          <span class="product-cat">${esc(p.category)} &bull; ${esc(p.subcategory)}</span>
          <div class="product-title" data-view-product="${p.id}">${esc(p.name)}</div>
          <div class="rating-row">
            <i class="fa-solid fa-star"></i> <strong>${p.rating}</strong>
            <span class="text-muted">(${p.reviewsCount})</span>
          </div>
          <div class="price-row">
            <span class="price-now">${formatINR(p.price)}</span>
            <span class="price-old">${formatINR(p.oldPrice)}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <button type="button" class="icon-btn" data-toggle-compare="${p.id}" title="Compare"><i class="fa-solid fa-code-compare"></i></button>
            <button type="button" class="icon-btn" data-view-product="${p.id}" title="View Details"><i class="fa-regular fa-eye"></i></button>
          </div>
        </div>
      </article>`;
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    const featured = PRODUCTS.filter((p) => p.tags.includes('featured')).slice(0, 8);
    $('#home-featured-grid').innerHTML = featured.map(productCardHTML).join('');

    const colItems = PRODUCTS.filter((p) => p.tags.includes(selectedCollection)).slice(0, 4);
    $('#home-collection-grid').innerHTML = colItems.map(productCardHTML).join('');

    $('#home-testimonials-grid').innerHTML = reviews
      .slice(0, 3)
      .map(
        (r) => `
      <div class="card">
        <div class="rating-row" style="margin-bottom:8px;">${'<i class="fa-solid fa-star"></i>'.repeat(r.rating)}</div>
        <p style="margin-bottom:12px;">"${esc(r.text)}"</p>
        <strong>${esc(r.name)}</strong> <span class="text-muted">&bull; ${r.date}</span>
      </div>`
      )
      .join('');
  }

  // ==================== SHOP VIEW ====================
  function renderShop() {
    const q = $('#shop-search').value.trim().toLowerCase();
    const cat = $('#filter-category').value;
    const maxPrice = Number($('#filter-price').value);
    const mat = $('#filter-material').value;
    const col = $('#filter-color').value;
    const brand = $('#filter-brand').value;
    const sort = $('#shop-sort').value;

    $('#filter-price-val').textContent = formatINR(maxPrice);

    let list = PRODUCTS.filter((p) => {
      return (
        (!q || p.name.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q) || p.material.toLowerCase().includes(q)) &&
        (!cat || p.category === cat) &&
        p.price <= maxPrice &&
        (!mat || p.material === mat) &&
        (!col || p.color === col) &&
        (!brand || p.brand === brand)
      );
    });

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') list.sort((a, b) => b.id - a.id);
    else list.sort((a, b) => b.reviewsCount - a.reviewsCount);

    $('#shop-results-count').textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
    $('#shop-products-grid').innerHTML = list.length
      ? list.map(productCardHTML).join('')
      : '<div class="card" style="grid-column:1/-1;text-align:center;padding:40px;">No furniture matches your filters. Click "Clear All" to reset.</div>';

    const recentProds = recentIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean).slice(0, 4);
    $('#recently-viewed-wrap').classList.toggle('hidden', recentProds.length === 0);
    $('#recently-viewed-grid').innerHTML = recentProds.map(productCardHTML).join('');
  }

  // ==================== PRODUCT DETAIL VIEW ====================
  function openProductDetail(id) {
    currentProductId = id;
    recentIds = [id, ...recentIds.filter((x) => x !== id)].slice(0, 6);
    saveJSON(STORAGE_KEYS.RECENT, recentIds);
    navigate('product');
  }

  function renderProductDetail(id) {
    const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
    const pReviews = reviews.filter((r) => r.productId === p.id);
    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
    const isWished = wishlist.includes(p.id);

    $('#product-detail-container').innerHTML = `
      <div class="detail-grid card">
        <div>
          <div class="detail-main-img"><img id="detail-hero-img" src="${p.gallery[0]}" alt="${esc(p.name)}" /></div>
          <div class="detail-thumbs">
            ${p.gallery.map((g, idx) => `<img src="${g}" class="detail-thumb ${idx === 0 ? 'active' : ''}" data-thumb="${g}" alt="Gallery" />`).join('')}
          </div>
        </div>
        <div>
          <span class="product-cat">${esc(p.brand)} &bull; ${esc(p.category)}</span>
          <h2 style="margin:6px 0;">${esc(p.name)}</h2>
          <div class="rating-row" style="margin-bottom:12px;">
            <i class="fa-solid fa-star"></i> <strong>${p.rating}</strong> <span>(${p.reviewsCount} Ratings) &bull; <span style="color:var(--green)">${p.stock}</span></span>
          </div>
          <div class="price-row" style="margin-bottom:14px;">
            <span class="price-now" style="font-size:1.6rem;">${formatINR(p.price)}</span>
            <span class="price-old">${formatINR(p.oldPrice)}</span>
            <span class="discount-pill" style="position:static;">Save ${discountPct(p)}%</span>
          </div>
          <p style="margin-bottom:16px;">${esc(p.desc)}</p>

          <div>
            <strong>Color Option:</strong>
            <div class="color-swatches">
              ${[p.color, 'Walnut Brown', 'Honey Teak'].filter((v, i, a) => a.indexOf(v) === i).map((c, i) => `<button type="button" class="swatch ${i === 0 ? 'active' : ''}">${esc(c)}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;gap:12px;align-items:center;margin:18px 0;flex-wrap:wrap;">
            <div class="qty-control">
              <button type="button" id="detail-qty-minus">-</button>
              <span id="detail-qty-val">1</span>
              <button type="button" id="detail-qty-plus">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="detail-add-cart"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
            <button type="button" class="btn btn-gold" id="detail-buy-now">Buy Now</button>
            <button type="button" class="icon-btn" data-toggle-wish="${p.id}"><i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i></button>
          </div>

          <div class="card" style="background:var(--cream);padding:14px;">
            <label for="pin-check-input" style="font-weight:700;font-size:0.85rem;">Check Delivery Availability (PIN Code)</label>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <input type="text" id="pin-check-input" placeholder="e.g. 641002 (Coimbatore)" maxlength="6" />
              <button type="button" id="pin-check-btn" class="btn btn-outline btn-sm">Check</button>
            </div>
            <small id="pin-check-msg" class="text-muted"></small>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:24px;">
        <div class="card">
          <h3>Specifications</h3>
          <table class="compare-table" style="margin-top:10px;">
            <tr><th>Material</th><td>${esc(p.material)}</td></tr>
            <tr><th>Dimensions</th><td>${esc(p.dimensions)}</td></tr>
            <tr><th>Weight</th><td>${esc(p.weight)}</td></tr>
            <tr><th>Brand</th><td>${esc(p.brand)}</td></tr>
            <tr><th>Warranty</th><td>5 Years Structural Warranty</td></tr>
          </table>
        </div>

        <div class="card">
          <h3>Customer Reviews (${pReviews.length})</h3>
          <div style="margin:10px 0 16px;display:grid;gap:10px;">
            ${pReviews.length ? pReviews.map((r) => `<div style="border-bottom:1px solid var(--border);padding-bottom:8px;"><strong>${esc(r.name)}</strong> (${r.rating}★) <span class="text-muted">${r.date}</span><p>${esc(r.text)}</p></div>`).join('') : '<p class="text-muted">Be the first to review this product.</p>'}
          </div>
          <form id="add-review-form">
            <h4>Write a Review</h4>
            <div class="form-row-2" style="margin-top:8px;">
              <input type="text" id="rev-name" placeholder="Your Name" required />
              <select id="rev-rating"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select>
            </div>
            <textarea id="rev-text" rows="2" placeholder="Share your experience..." required style="margin:8px 0;"></textarea>
            <button type="submit" class="btn btn-outline btn-sm">Submit Review</button>
          </form>
        </div>
      </div>

      <div style="margin-top:32px;">
        <h3 style="margin-bottom:16px;">Related Products</h3>
        <div class="products-grid">${related.map(productCardHTML).join('')}</div>
      </div>
    `;

    let qty = 1;
    $('#detail-qty-minus').addEventListener('click', () => { if (qty > 1) $('#detail-qty-val').textContent = --qty; });
    $('#detail-qty-plus').addEventListener('click', () => { $('#detail-qty-val').textContent = ++qty; });
    $('#detail-add-cart').addEventListener('click', () => addToCart(p.id, qty));
    $('#detail-buy-now').addEventListener('click', () => { addToCart(p.id, qty); navigate('checkout'); });
    $$('.detail-thumb').forEach((t) => t.addEventListener('click', () => {
      $$('.detail-thumb').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      $('#detail-hero-img').src = t.dataset.thumb;
    }));
    $$('.swatch').forEach((s) => s.addEventListener('click', () => {
      $$('.swatch').forEach((x) => x.classList.remove('active'));
      s.classList.add('active');
    }));
    $('#pin-check-btn').addEventListener('click', () => {
      const pin = $('#pin-check-input').value.trim();
      $('#pin-check-msg').textContent = /^\d{6}$/.test(pin) ? `Delivery available to ${pin} within 4–6 business days with free installation.` : 'Please enter a valid 6-digit Indian PIN code.';
    });
    $('#add-review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#rev-name').value.trim();
      const text = $('#rev-text').value.trim();
      if (!name || !text) return toast('Please enter your name and review.', true);
      reviews.unshift({ id: 'r' + Date.now(), productId: p.id, name, rating: Number($('#rev-rating').value), date: new Date().toISOString().slice(0, 10), text });
      saveJSON(STORAGE_KEYS.REVIEWS, reviews);
      toast('Thank you for your review!');
      renderProductDetail(p.id);
    });
  }

  // ==================== CART & CHECKOUT ====================
  function addToCart(productId, qty = 1) {
    const existing = cart.find((i) => i.id === productId);
    if (existing) existing.qty += qty;
    else cart.push({ id: productId, qty });
    saveJSON(STORAGE_KEYS.CART, cart);
    updateHeaderBadges();
    toast('Added to shopping cart!');
  }

  function calculateTotals(deliveryType = 'Standard Delivery') {
    const subtotal = cart.reduce((s, item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return s + (p ? p.price * item.qty : 0);
    }, 0);
    let delivery = subtotal === 0 ? 0 : subtotal >= 45000 ? 0 : 500;
    if (deliveryType === 'Express Delivery' && subtotal > 0) delivery = 1200;
    let discount = 0;
    if (appliedCoupon === 'HOMEMART10') discount = Math.round(subtotal * 0.1);
    else if (appliedCoupon === 'WELCOME2000' && subtotal >= 20000) discount = 2000;
    else if (subtotal >= 30000) discount = 2000; // Auto festive discount
    const total = Math.max(0, subtotal + delivery - discount);
    return { subtotal, delivery, discount, total };
  }

  function renderCart() {
    const box = $('#cart-content');
    if (!cart.length) {
      box.innerHTML = `
        <div class="card" style="text-align:center;padding:50px 20px;">
          <i class="fa-solid fa-bag-shopping" style="font-size:3rem;color:var(--gold);margin-bottom:14px;"></i>
          <h3>Your Shopping Cart is Empty</h3>
          <p class="text-muted" style="margin:8px 0 18px;">Explore handcrafted sofas, beds, and dining sets made for your home.</p>
          <button type="button" class="btn btn-primary" data-route="shop">Start Shopping</button>
        </div>`;
      return;
    }

    const { subtotal, delivery, discount, total } = calculateTotals();
    box.innerHTML = `
      <div class="cart-layout">
        <div class="card">
          ${cart
            .map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.id);
              if (!p) return '';
              return `
              <div class="cart-item">
                <img src="${p.image}" alt="${esc(p.name)}" />
                <div style="flex:1;">
                  <h4>${esc(p.name)}</h4>
                  <span class="text-muted">${formatINR(p.price)} each</span>
                </div>
                <div class="qty-control">
                  <button type="button" data-cart-dec="${p.id}">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${p.id}">+</button>
                </div>
                <strong>${formatINR(p.price * item.qty)}</strong>
                <button type="button" class="icon-btn" data-cart-del="${p.id}" title="Remove"><i class="fa-solid fa-trash text-danger"></i></button>
              </div>`;
            })
            .join('')}
        </div>
        <aside class="card">
          <h3 style="margin-bottom:14px;">Order Summary</h3>
          <div style="display:flex;gap:8px;margin-bottom:14px;">
            <input type="text" id="coupon-input" placeholder="Coupon (HOMEMART10 / WELCOME2000)" value="${appliedCoupon || ''}" />
            <button type="button" id="apply-coupon-btn" class="btn btn-outline btn-sm">Apply</button>
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
          <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? 'FREE' : formatINR(delivery)}</span></div>
          <div class="summary-row"><span>Discount</span><span style="color:var(--green);">-${formatINR(discount)}</span></div>
          <div class="summary-row summary-total"><span>Total</span><span>${formatINR(total)}</span></div>
          <button type="button" class="btn btn-primary btn-block" style="margin-top:16px;" data-route="checkout">Proceed to Checkout</button>
        </aside>
      </div>`;

    $('#apply-coupon-btn').addEventListener('click', () => {
      const code = $('#coupon-input').value.trim().toUpperCase();
      if (['HOMEMART10', 'WELCOME2000'].includes(code)) {
        appliedCoupon = code;
        toast(`Coupon ${code} applied!`);
        renderCart();
      } else {
        toast('Invalid coupon. Try HOMEMART10 or WELCOME2000.', true);
      }
    });
  }

  function renderCheckout() {
    if (!cart.length) {
      toast('Add items to your cart before checkout.', true);
      return navigate('shop');
    }
    const delType = $('input[name="deliveryOption"]:checked')?.value || 'Standard Delivery';
    const { subtotal, delivery, discount, total } = calculateTotals(delType);
    $('#checkout-summary-box').innerHTML = `
      <h3 style="margin-bottom:14px;">Order Summary</h3>
      ${cart
        .map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          return `<div class="summary-row"><span>${esc(p?.name)} x${i.qty}</span><span>${formatINR((p?.price || 0) * i.qty)}</span></div>`;
        })
        .join('')}
      <hr class="divider" />
      <div class="summary-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery (${delType})</span><span>${delivery === 0 ? 'FREE' : formatINR(delivery)}</span></div>
      <div class="summary-row"><span>Discount</span><span>-${formatINR(discount)}</span></div>
      <div class="summary-row summary-total"><span>Final Total</span><span>${formatINR(total)}</span></div>
    `;
  }

  // ==================== WISHLIST, ACCOUNT, TRACKING ====================
  function renderWishlist() {
    const items = wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    $('#wishlist-grid').innerHTML = items.length
      ? items.map(productCardHTML).join('')
      : '<div class="card" style="grid-column:1/-1;text-align:center;padding:40px;">Your wishlist is empty. Tap the heart icon on any furniture item to save it.</div>';
  }

  function renderAccount(tab = 'profile') {
    if (!sessionUser) {
      toast('Please login to view your account.', true);
      return navigate('auth');
    }
    $$('.acc-tab[data-acc-tab]').forEach((b) => b.classList.toggle('active', b.dataset.accTab === tab));
    $('#acc-name').textContent = sessionUser.name;
    $('#acc-email').textContent = sessionUser.email;
    $('#acc-avatar').textContent = sessionUser.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

    const box = $('#account-tab-content');
    if (tab === 'profile') {
      box.innerHTML = `<h3>My Profile</h3><p style="margin-top:12px;"><strong>Name:</strong> ${esc(sessionUser.name)}</p><p><strong>Email:</strong> ${esc(sessionUser.email)}</p><p><strong>Phone:</strong> ${esc(sessionUser.phone || '+91 98422 12345')}</p><p><strong>Location:</strong> ${esc(sessionUser.city || 'Coimbatore, Tamil Nadu')}</p>`;
    } else if (tab === 'orders') {
      box.innerHTML = `<h3>My Orders (${orders.length})</h3><div style="display:grid;gap:12px;margin-top:14px;">${orders
        .map((o) => `<div class="card" style="padding:14px;"><strong>${o.id}</strong> &bull; ${o.date} &bull; <strong>${formatINR(o.total)}</strong><br><span class="text-muted">${o.delivery} &bull; ${o.payment}</span></div>`)
        .join('')}</div>`;
    } else if (tab === 'addresses') {
      box.innerHTML = `<h3>Saved South Indian Addresses</h3><div class="grid-2" style="margin-top:14px;">${SAMPLE_ADDRESSES.map(
        (a) => `<div class="card" style="padding:14px;"><strong>${esc(a.name)}</strong><p class="text-muted">${esc(a.house)}, ${esc(a.street)}, ${esc(a.city)}, ${esc(a.state)} - ${a.pin}</p><small>${a.phone}</small></div>`
      ).join('')}</div>`;
    }
  }

  function renderTracking(orderId = null) {
    $('#track-quick-ids').innerHTML = orders.map((o) => `<button type="button" class="pill" data-track-id="${o.id}">${o.id}</button>`).join('');
    const targetId = orderId || $('#track-order-input').value.trim() || orders[0]?.id;
    const order = orders.find((o) => o.id.toLowerCase() === String(targetId).toLowerCase());
    const box = $('#track-result-box');

    if (!order) {
      box.innerHTML = '<p class="text-danger">Order ID not found. Try one of the sample order IDs above.</p>';
      return;
    }
    const steps = ['Order Placed', 'Order Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const icons = ['fa-receipt', 'fa-check-double', 'fa-hammer', 'fa-truck-fast', 'fa-motorcycle', 'fa-house-circle-check'];
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div><strong>Order ID:</strong> ${order.id} &bull; <strong>Customer:</strong> ${esc(order.customer)}</div>
        <div><strong>Total:</strong> ${formatINR(order.total)}</div>
      </div>
      <div class="tracker-steps">
        ${steps.map((st, idx) => `<div class="track-step ${idx <= order.statusIdx ? 'done' : ''}"><i class="fa-solid ${icons[idx]}"></i>${st}</div>`).join('')}
      </div>`;
  }

  function openCompareModal() {
    const items = compareIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    $('#compare-body').innerHTML = items.length
      ? `<table class="compare-table">
          <tr><th>Feature</th>${items.map((p) => `<th>${esc(p.name)}</th>`).join('')}</tr>
          <tr><td>Price</td>${items.map((p) => `<td><strong>${formatINR(p.price)}</strong></td>`).join('')}</tr>
          <tr><td>Material</td>${items.map((p) => `<td>${esc(p.material)}</td>`).join('')}</tr>
          <tr><td>Dimensions</td>${items.map((p) => `<td>${esc(p.dimensions)}</td>`).join('')}</tr>
          <tr><td>Weight</td>${items.map((p) => `<td>${esc(p.weight)}</td>`).join('')}</tr>
          <tr><td>Rating</td>${items.map((p) => `<td>${p.rating} ★</td>`).join('')}</tr>
        </table>`
      : '<p class="text-muted">Click the compare icon on up to 3 products to compare them side-by-side.</p>';
    $('#compare-modal').classList.remove('hidden');
  }

  // ==================== EVENTS & INIT ====================
  function bindEvents() {
    // Route links
    document.addEventListener('click', (e) => {
      const routeEl = e.target.closest('[data-route]');
      if (routeEl) {
        e.preventDefault();
        navigate(routeEl.dataset.route);
        return;
      }
      const catEl = e.target.closest('[data-cat-link]');
      if (catEl) {
        e.preventDefault();
        $('#filter-category').value = catEl.dataset.catLink;
        navigate('shop');
        return;
      }
      const prodEl = e.target.closest('[data-view-product]');
      if (prodEl) return openProductDetail(Number(prodEl.dataset.viewProduct));

      const addCartEl = e.target.closest('[data-add-cart]');
      if (addCartEl) return addToCart(Number(addCartEl.dataset.addCart), 1);

      const wishEl = e.target.closest('[data-toggle-wish]');
      if (wishEl) {
        const id = Number(wishEl.dataset.toggleWish);
        if (wishlist.includes(id)) {
          wishlist = wishlist.filter((x) => x !== id);
          toast('Removed from wishlist');
        } else {
          wishlist.push(id);
          toast('Saved to wishlist');
        }
        saveJSON(STORAGE_KEYS.WISHLIST, wishlist);
        updateHeaderBadges();
        const activeView = $('.page-view.active')?.id.replace('view-', '');
        if (activeView) navigate(activeView);
        return;
      }

      const compEl = e.target.closest('[data-toggle-compare]');
      if (compEl) {
        const id = Number(compEl.dataset.toggleCompare);
        if (compareIds.includes(id)) compareIds = compareIds.filter((x) => x !== id);
        else if (compareIds.length >= 3) return toast('Compare up to 3 products at a time.', true);
        else compareIds.push(id);
        updateHeaderBadges();
        toast('Updated product comparison list.');
        return;
      }

      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        const item = cart.find((i) => i.id === Number(inc.dataset.cartInc));
        if (item) item.qty++;
        saveJSON(STORAGE_KEYS.CART, cart);
        updateHeaderBadges();
        renderCart();
      }
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        const item = cart.find((i) => i.id === Number(dec.dataset.cartDec));
        if (item && item.qty > 1) item.qty--;
        saveJSON(STORAGE_KEYS.CART, cart);
        updateHeaderBadges();
        renderCart();
      }
      const del = e.target.closest('[data-cart-del]');
      if (del) {
        cart = cart.filter((i) => i.id !== Number(del.dataset.cartDel));
        saveJSON(STORAGE_KEYS.CART, cart);
        updateHeaderBadges();
        renderCart();
      }

      const trackQuick = e.target.closest('[data-track-id]');
      if (trackQuick) {
        $('#track-order-input').value = trackQuick.dataset.trackId;
        renderTracking(trackQuick.dataset.trackId);
      }
    });

    // Header & Mobile Drawer
    $('#hamburger-btn').addEventListener('click', () => {
      $('#mobile-drawer').classList.add('open');
      $('#mobile-drawer-backdrop').classList.remove('hidden');
    });
    $('#drawer-close-btn').addEventListener('click', () => {
      $('#mobile-drawer').classList.remove('open');
      $('#mobile-drawer-backdrop').classList.add('hidden');
    });
    $('#mobile-drawer-backdrop').addEventListener('click', () => {
      $('#mobile-drawer').classList.remove('open');
      $('#mobile-drawer-backdrop').classList.add('hidden');
    });

    $('#header-account-btn').addEventListener('click', () => navigate(sessionUser ? 'account' : 'auth'));
    $('#compare-open-btn').addEventListener('click', openCompareModal);
    $$('.modal-close, .modal-backdrop').forEach((el) => el.addEventListener('click', () => el.closest('.modal').classList.add('hidden')));

    // Theme
    $('#theme-toggle-btn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_KEYS.THEME, next);
    });

    // Search Bar & Suggestions
    $('#search-toggle-btn').addEventListener('click', () => $('#search-bar-panel').classList.toggle('hidden'));
    $('#search-close-btn').addEventListener('click', () => $('#search-bar-panel').classList.add('hidden'));
    $('#header-search-input').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      const box = $('#search-suggestions');
      if (!q) return box.classList.add('hidden');
      const hits = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)).slice(0, 6);
      box.innerHTML = hits.length
        ? hits.map((p) => `<div class="suggestion-item" data-view-product="${p.id}"><span>${esc(p.name)}</span><strong>${formatINR(p.price)}</strong></div>`).join('')
        : '<div class="suggestion-item text-muted">No matching furniture</div>';
      box.classList.remove('hidden');
    });
    $('#header-search-go').addEventListener('click', () => {
      $('#shop-search').value = $('#header-search-input').value;
      $('#search-bar-panel').classList.add('hidden');
      navigate('shop');
    });

    // Home collection tabs & Newsletter
    $$('#home-collection-tabs .pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#home-collection-tabs .pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCollection = btn.dataset.collection;
        renderHome();
      });
    });
    $('#newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#newsletter-email').value.trim();
      if (!/\S+@\S+\.\S+/.test(email)) return toast('Please enter a valid email address.', true);
      $('#newsletter-form').reset();
      toast('Subscribed to HomeMart Design Digest!');
    });

    // Shop filters
    ['#shop-search', '#filter-category', '#filter-price', '#filter-material', '#filter-color', '#filter-brand', '#shop-sort'].forEach((s) => {
      $(s).addEventListener('input', renderShop);
    });
    $('#clear-filters-btn').addEventListener('click', () => {
      $('#shop-search').value = '';
      $('#filter-category').value = '';
      $('#filter-price').value = 50000;
      $('#filter-material').value = '';
      $('#filter-color').value = '';
      $('#filter-brand').value = '';
      $('#shop-sort').value = 'popular';
      renderShop();
    });

    // Clear Cart
    $('#clear-cart-btn').addEventListener('click', () => {
      cart = [];
      saveJSON(STORAGE_KEYS.CART, cart);
      updateHeaderBadges();
      renderCart();
    });

    // Checkout
    $('#quick-address-select').addEventListener('change', (e) => {
      const a = SAMPLE_ADDRESSES[Number(e.target.value)];
      if (!a) return;
      $('#chk-name').value = a.name;
      $('#chk-email').value = a.email;
      $('#chk-phone').value = a.phone;
      $('#chk-house').value = a.house;
      $('#chk-street').value = a.street;
      $('#chk-city').value = a.city;
      $('#chk-state').value = a.state;
      $('#chk-pin').value = a.pin;
    });
    $$('input[name="deliveryOption"]').forEach((r) => r.addEventListener('change', renderCheckout));
    $('#checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#chk-name').value.trim();
      const email = $('#chk-email').value.trim();
      const phone = $('#chk-phone').value.trim();
      const house = $('#chk-house').value.trim();
      const street = $('#chk-street').value.trim();
      const city = $('#chk-city').value.trim();
      const pin = $('#chk-pin').value.trim();

      if (!name || !/\S+@\S+\.\S+/.test(email) || !phone || !house || !street || !city || !/^\d{6}$/.test(pin)) {
        return toast('Please fill all shipping fields with a valid 6-digit PIN.', true);
      }
      const delivery = $('input[name="deliveryOption"]:checked').value;
      const payment = $('input[name="paymentMethod"]:checked').value;
      const { total } = calculateTotals(delivery);
      const orderId = 'HM-2026-' + Math.floor(1000 + Math.random() * 9000);
      const newOrder = {
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        customer: name,
        total,
        statusIdx: 1,
        delivery,
        payment,
        items: cart.map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          return { id: i.id, name: p?.name, qty: i.qty, price: p?.price };
        })
      };
      orders.unshift(newOrder);
      saveJSON(STORAGE_KEYS.ORDERS, orders);
      cart = [];
      appliedCoupon = null;
      saveJSON(STORAGE_KEYS.CART, cart);
      updateHeaderBadges();

      $('#order-confirmation-box').innerHTML = `
        <i class="fa-solid fa-circle-check" style="font-size:3.5rem;color:var(--green);margin-bottom:12px;"></i>
        <h2>Thank You, ${esc(name)}!</h2>
        <p class="text-muted" style="margin:8px 0 18px;">Your simulated order has been confirmed.</p>
        <div class="card" style="background:var(--cream);margin-bottom:18px;">
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Total Paid (${payment}):</strong> ${formatINR(total)}</p>
          <p><strong>Delivery:</strong> ${delivery} to ${esc(city)} - ${pin}</p>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-route="tracking">Track Order</button>
          <button type="button" class="btn btn-outline" data-route="shop">Continue Shopping</button>
        </div>`;
      navigate('confirmation');
      toast(`Order ${orderId} placed!`);
    });

    // Auth & Account
    $$('.auth-tab').forEach((t) => t.addEventListener('click', () => {
      $$('.auth-tab').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      $('#login-form').classList.toggle('active', t.dataset.authTab === 'login');
      $('#register-form').classList.toggle('active', t.dataset.authTab === 'register');
    }));
    $('#fill-demo-auth').addEventListener('click', () => {
      $('#login-email').value = 'admin@homemart.com';
      $('#login-password').value = 'admin123';
      $('#login-form').dispatchEvent(new Event('submit'));
    });
    $('#forgot-pw-btn').addEventListener('click', () => toast('Demo mode: Use admin@homemart.com / admin123'));
    $('#login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#login-email').value.trim();
      const pw = $('#login-password').value.trim();
      const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === pw);
      if (!u) return toast('Invalid email or password.', true);
      sessionUser = u;
      saveJSON(STORAGE_KEYS.SESSION, sessionUser);
      updateHeaderBadges();
      toast(`Welcome back, ${u.name}!`);
      navigate('account');
    });
    $('#register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#reg-name').value.trim();
      const email = $('#reg-email').value.trim();
      const phone = $('#reg-phone').value.trim();
      const pw = $('#reg-password').value;
      const cfm = $('#reg-confirm').value;
      if (!name || !/\S+@\S+\.\S+/.test(email) || !phone || pw.length < 6 || pw !== cfm) {
        return toast('Check registration fields (password min 6 chars & must match).', true);
      }
      const newUser = { name, email, phone, password: pw, city: 'Coimbatore, Tamil Nadu' };
      users.push(newUser);
      saveJSON(STORAGE_KEYS.USERS, users);
      sessionUser = newUser;
      saveJSON(STORAGE_KEYS.SESSION, sessionUser);
      updateHeaderBadges();
      toast('Account created!');
      navigate('account');
    });
    $$('.acc-tab[data-acc-tab]').forEach((b) => b.addEventListener('click', () => renderAccount(b.dataset.accTab)));
    $('#acc-logout-btn').addEventListener('click', () => {
      sessionUser = null;
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      updateHeaderBadges();
      toast('Logged out.');
      navigate('home');
    });

    // Contact & Tracking
    $('#contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!$('#con-name').value.trim() || !/\S+@\S+\.\S+/.test($('#con-email').value) || !$('#con-message').value.trim()) {
        return toast('Please fill all contact form fields.', true);
      }
      $('#contact-form').reset();
      toast('Message sent! Our Coimbatore team will contact you shortly.');
    });
    $('#track-order-btn').addEventListener('click', () => renderTracking($('#track-order-input').value.trim()));
  }

  // ==================== BOOT ====================
  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    bindEvents();
    updateHeaderBadges();
    renderHome();
  });
})();
