document.addEventListener('DOMContentLoaded', () => {

  /* ============ LOADER ============ */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hide'), 500);
  });
  setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 2200);

  /* ============ YEAR ============ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ============ HEADER SCROLL ============ */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ============ HAMBURGER MENU ============ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  /* ============ DARK MODE ============ */
  const darkToggle = document.getElementById('darkToggle');
  let theme = 'light';
  const applyTheme = () => document.documentElement.setAttribute('data-theme', theme);
  darkToggle.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme();
  });

  /* ============ CRUMB PARTICLE FIELD ============ */
  const crumbField = document.getElementById('crumbField');
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('span');
    dot.className = 'crumb-dot';
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDuration = (6 + Math.random() * 8) + 's';
    dot.style.animationDelay = (Math.random() * 6) + 's';
    crumbField.appendChild(dot);
  }

  /* ============ SCROLL REVEAL ============ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ============ ANIMATED COUNTERS ============ */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ============================================================
     DATA
     ============================================================ */
  const PRODUCTS = [
    { id: 'p1', cat: 'popcorn', name: 'Sweet Popcorn', img: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400&q=80', desc: 'Light, airy popcorn glazed with a delicate sweet coating.', flavors: ['Original Sweet', 'Vanilla'], sizes: ['50g', '100g', '250g'], price: '₦500' },
    { id: 'p2', cat: 'popcorn', name: 'Butter Popcorn', img: 'https://images.unsplash.com/photo-1578849278676-3c3ae2f10b1c?w=400&q=80', desc: 'Rich, buttery popcorn popped fresh for maximum crunch.', flavors: ['Classic Butter', 'Extra Butter'], sizes: ['50g', '100g', '250g'], price: '₦500' },
    { id: 'p3', cat: 'popcorn', name: 'Caramel Popcorn', img: 'https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=400&q=80', desc: 'Golden caramel-coated popcorn with a satisfying crunch.', flavors: ['Golden Caramel', 'Salted Caramel'], sizes: ['50g', '100g', '250g'], price: '₦550' },
    { id: 'p4', cat: 'chinchin', name: 'Classic Chinchin', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80', desc: 'Traditional fried pastry snack, lightly sweetened and crunchy.', flavors: ['Classic', 'Nutmeg'], sizes: ['100g', '200g', '500g'], price: '₦700' },
    { id: 'p5', cat: 'chinchin', name: 'Crunchy Chinchin', img: 'https://images.unsplash.com/photo-1631206724983-c8a3f3b96c1f?w=400&q=80', desc: 'Extra crispy chinchin cut small for that perfect bite.', flavors: ['Extra Crunch', 'Spiced'], sizes: ['100g', '200g', '500g'], price: '₦700' },
    { id: 'p6', cat: 'chips', name: 'Plantain Chips', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80', desc: 'Thinly sliced plantain, fried to a golden, crispy finish.', flavors: ['Salted', 'Sweet'], sizes: ['50g', '100g', '200g'], price: '₦600' },
    { id: 'p7', cat: 'chips', name: 'Potato Chips', img: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?w=400&q=80', desc: 'Crispy potato chips seasoned to perfection.', flavors: ['Salted', 'Spicy Pepper', 'BBQ'], sizes: ['50g', '100g', '200g'], price: '₦600' },
    { id: 'p8', cat: 'popcorn', name: 'Jidex Popcorn Mix', img: 'https://images.unsplash.com/photo-1621939514649-a80e5d9d2f5a?w=400&q=80', desc: 'A festive blend of sweet, butter and caramel popcorn.', flavors: ['Party Mix'], sizes: ['300g'], price: '₦1,200' },
    { id: 'p9', cat: 'chips', name: 'Spicy Plantain Chips', img: 'https://images.unsplash.com/photo-1599490659213-b2b9527bd087?w=400&q=80', desc: 'Bold pepper-spiced plantain chips for the adventurous.', flavors: ['Pepper Spice'], sizes: ['50g', '100g'], price: '₦650' }
  ];

  const WHY = [
    { icon: '🌿', title: 'Fresh Ingredients', desc: 'Sourced locally and inspected before every production run.' },
    { icon: '🔊', title: 'Crunchy Taste', desc: 'Engineered texture that stays crisp from factory to shelf.' },
    { icon: '❤️', title: 'Loved by Families', desc: 'A household name across Nigerian homes and schools.' },
    { icon: '💰', title: 'Affordable Prices', desc: 'Premium quality snacking that doesn\'t break the bank.' },
    { icon: '✅', title: 'Quality Certified', desc: 'NAFDAC, SON and ISO 22000 verified production standards.' },
    { icon: '🇳🇬', title: 'Made in Nigeria', desc: 'Proudly manufactured in Lagos, employing local talent.' }
  ];

  const DISTRIBUTORS = [
    { name: 'Lagos Foods Distribution Co.', country: 'Nigeria', city: 'Lagos', continent: 'Africa', flag: '🇳🇬', email: 'sales@lagosfoods.ng', phone: '+234 803 111 2233', x: 495, y: 290 },
    { name: 'Golden Star Trading', country: 'Ghana', city: 'Accra', continent: 'Africa', flag: '🇬🇭', email: 'info@goldenstar.gh', phone: '+233 24 555 6677', x: 470, y: 285 },
    { name: 'Cape Retail Partners', country: 'South Africa', city: 'Cape Town', continent: 'Africa', flag: '🇿🇦', email: 'partners@capretail.co.za', phone: '+27 21 444 8899', x: 545, y: 420 },
    { name: 'Thames Wholesale Ltd.', country: 'United Kingdom', city: 'London', continent: 'Europe', flag: '🇬🇧', email: 'orders@thameswholesale.co.uk', phone: '+44 20 7946 0011', x: 470, y: 160 },
    { name: 'Liberty Snack Imports', country: 'United States', city: 'New York', continent: 'North America', flag: '🇺🇸', email: 'imports@libertysnack.com', phone: '+1 212 555 0148', x: 260, y: 190 },
    { name: 'Maple Grove Distribution', country: 'Canada', city: 'Toronto', continent: 'North America', flag: '🇨🇦', email: 'hello@maplegrove.ca', phone: '+1 416 555 0199', x: 255, y: 145 },
    { name: 'Emirates Gourmet Trading', country: 'United Arab Emirates', city: 'Dubai', continent: 'Middle East', flag: '🇦🇪', email: 'trade@emiratesgourmet.ae', phone: '+971 4 555 2211', x: 615, y: 245 },
    { name: 'Berlin Fine Foods', country: 'Germany', city: 'Berlin', continent: 'Europe', flag: '🇩🇪', email: 'contact@berlinfinefoods.de', phone: '+49 30 555 0177', x: 500, y: 155 }
  ];

  const GALLERY = [
    { cat: 'popcorn', img: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600&q=80', caption: 'Sweet Popcorn batch' },
    { cat: 'chinchin', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=80', caption: 'Classic Chinchin' },
    { cat: 'chips', img: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?w=600&q=80', caption: 'Potato Chips fresh fry' },
    { cat: 'factory', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80', caption: 'Production line' },
    { cat: 'events', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80', caption: 'Lagos Trade Fair 2025' },
    { cat: 'chips', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=80', caption: 'Plantain Chips display' },
    { cat: 'popcorn', img: 'https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=600&q=80', caption: 'Caramel Popcorn' },
    { cat: 'factory', img: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&q=80', caption: 'Quality control team' },
    { cat: 'chinchin', img: 'https://images.unsplash.com/photo-1631206724983-c8a3f3b96c1f?w=600&q=80', caption: 'Crunchy Chinchin packing' },
    { cat: 'events', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', caption: 'School donation drive' },
    { cat: 'factory', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80', caption: 'Warehouse dispatch' },
    { cat: 'popcorn', img: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=600&q=80', caption: 'Popcorn tasting session' }
  ];

  const TESTIMONIALS = [
    { quote: 'Our customers love the popcorn.', name: 'Distributor', role: 'Ghana' },
    { quote: 'The crunch is unmatched.', name: 'Retailer', role: 'Lagos' },
    { quote: 'Excellent quality and packaging.', name: 'Supermarket Owner', role: 'Abuja' },
    { quote: 'Jidex chips fly off our shelves every week.', name: 'Store Manager', role: 'Port Harcourt' }
  ];

  const NEWS = [
    { tag: 'Product Launch', title: 'Jidex Introduces Caramel Popcorn Nationwide', date: 'June 2026', img: 'https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=400&q=80' },
    { tag: 'Expansion', title: 'New Factory Line Doubles Production Capacity', date: 'April 2026', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80' },
    { tag: 'Global', title: 'Jidex Foods Now Exporting to the UAE', date: 'February 2026', img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&q=80' },
    { tag: 'Events', title: 'Jidex Foods Wows Crowds at Lagos Trade Fair', date: 'November 2025', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80' }
  ];

  const FAQS = [
    { q: 'Where are your products available?', a: 'Jidex snacks are available in supermarkets, retail stores and schools across Nigeria, and through our growing international distributor network.' },
    { q: 'How can I become a distributor?', a: 'Fill out the "Become a Distributor" form on this page with your company details, and our partnerships team will reach out within 48 hours.' },
    { q: 'Do you export internationally?', a: 'Yes — we currently export to Ghana, South Africa, the United Kingdom, the United States, Canada, the UAE and Germany, with more markets opening regularly.' },
    { q: 'What certifications do your products have?', a: 'All Jidex products are NAFDAC registered, ISO 22000:2018 certified, HACCP compliant and SON approved.' },
    { q: 'What is the minimum order quantity for distributors?', a: 'Minimum order quantities vary by product line and region — reach out via the quote form and our sales team will guide you.' }
  ];

  /* ============================================================
     RENDER: PRODUCTS
     ============================================================ */
  const productGrid = document.getElementById('productGrid');
  let selectedForCompare = new Set();

  function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    PRODUCTS.filter(p => filter === 'all' || p.cat === filter).forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card reveal in-view';
      card.innerHTML = `
        <input type="checkbox" class="pc-select" data-id="${p.id}" aria-label="Select ${p.name} to compare">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="pc-meta">
          ${p.flavors.map(f => `<span class="pc-tag">${f}</span>`).join('')}
        </div>
        <div class="pc-meta">
          ${p.sizes.map(s => `<span class="pc-tag">${s}</span>`).join('')}
        </div>
        <button class="pc-view" data-id="${p.id}">View Details →</button>
      `;
      productGrid.appendChild(card);
    });
  }
  renderProducts();

  document.querySelectorAll('.product-filters .pf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.product-filters .pf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  const productModal = document.getElementById('productModal');
  const productModalCard = document.getElementById('productModalCard');

  productGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('pc-view')) {
      const p = PRODUCTS.find(x => x.id === e.target.dataset.id);
      productModalCard.innerHTML = `
        <button class="modal-close" id="pdClose">&times;</button>
        <div class="product-detail">
          <img src="${p.img}" alt="${p.name}">
          <div class="product-detail-body">
            <span class="eyebrow">${p.cat}</span>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p><strong>Flavors:</strong> ${p.flavors.join(', ')}</p>
            <p><strong>Sizes:</strong> ${p.sizes.join(', ')}</p>
            <p><strong>Indicative Price:</strong> ${p.price}</p>
            <a href="#distribute" class="btn btn-primary" id="pdCta">Enquire About This Product</a>
          </div>
        </div>`;
      productModal.classList.add('open');
      document.getElementById('pdClose').addEventListener('click', () => productModal.classList.remove('open'));
      document.getElementById('pdCta').addEventListener('click', () => productModal.classList.remove('open'));
    }
    if (e.target.classList.contains('pc-select')) {
      if (e.target.checked) selectedForCompare.add(e.target.dataset.id);
      else selectedForCompare.delete(e.target.dataset.id);
      document.getElementById('compareCount').textContent = `(${selectedForCompare.size})`;
    }
  });

  productModal.addEventListener('click', (e) => { if (e.target === productModal) productModal.classList.remove('open'); });

  /* Compare modal */
  const compareModal = document.getElementById('compareModal');
  document.getElementById('compareBtn').addEventListener('click', () => {
    const items = PRODUCTS.filter(p => selectedForCompare.has(p.id));
    const table = document.getElementById('compareTable');
    if (!items.length) {
      table.innerHTML = '<tr><td>Select at least one product using the checkboxes on each card to compare.</td></tr>';
    } else {
      table.innerHTML = `
        <tr><th>Product</th>${items.map(i => `<td>${i.name}</td>`).join('')}</tr>
        <tr><th>Category</th>${items.map(i => `<td>${i.cat}</td>`).join('')}</tr>
        <tr><th>Flavors</th>${items.map(i => `<td>${i.flavors.join(', ')}</td>`).join('')}</tr>
        <tr><th>Sizes</th>${items.map(i => `<td>${i.sizes.join(', ')}</td>`).join('')}</tr>
        <tr><th>Price</th>${items.map(i => `<td>${i.price}</td>`).join('')}</tr>`;
    }
    compareModal.classList.add('open');
  });
  document.getElementById('compareClose').addEventListener('click', () => compareModal.classList.remove('open'));
  compareModal.addEventListener('click', (e) => { if (e.target === compareModal) compareModal.classList.remove('open'); });

  /* Download catalog (generates a simple text summary as a downloadable file) */
  document.getElementById('downloadCatalog').addEventListener('click', (e) => {
    e.preventDefault();
    const lines = ['JIDEX FOODS NIG. LTD — PRODUCT CATALOG', '========================================', ''];
    PRODUCTS.forEach(p => {
      lines.push(`${p.name} (${p.cat})`, p.desc, `Flavors: ${p.flavors.join(', ')}`, `Sizes: ${p.sizes.join(', ')}`, `Indicative Price: ${p.price}`, '');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Jidex-Foods-Product-Catalog.txt';
    a.click();
  });

  /* ============================================================
     RENDER: WHY CHOOSE
     ============================================================ */
  const whyGrid = document.getElementById('whyGrid');
  WHY.forEach(w => {
    const card = document.createElement('div');
    card.className = 'why-card reveal';
    card.innerHTML = `<div class="why-icon">${w.icon}</div><h3>${w.title}</h3><p>${w.desc}</p>`;
    whyGrid.appendChild(card);
  });
  whyGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============================================================
     RENDER: DISTRIBUTOR MAP + LIST
     ============================================================ */
  const mapDots = document.getElementById('mapDots');
  const distList = document.getElementById('distList');

  function renderMap(list) {
    mapDots.innerHTML = list.map(d => `
      <g class="map-point" data-name="${d.name}">
        <circle class="map-dot-ring" cx="${d.x}" cy="${d.y}" r="6"/>
        <circle class="map-dot" cx="${d.x}" cy="${d.y}" r="6"><title>${d.name} — ${d.city}, ${d.country}</title></circle>
      </g>`).join('');
  }

  function renderDistList(list) {
    distList.innerHTML = list.length ? list.map(d => `
      <div class="dist-card">
        <span class="dist-flag">${d.flag}</span>
        <div>
          <h4>${d.name}</h4>
          <p class="dc-country">${d.country} · ${d.city}</p>
          <p>${d.email}</p>
          <p>${d.phone}</p>
        </div>
      </div>`).join('') : '<p>No distributors match your search.</p>';
  }
  renderMap(DISTRIBUTORS);
  renderDistList(DISTRIBUTORS);

  let activeContinent = 'all';
  function filterDistributors() {
    const q = document.getElementById('distSearch').value.toLowerCase();
    const filtered = DISTRIBUTORS.filter(d =>
      (activeContinent === 'all' || d.continent === activeContinent) &&
      (d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.city.toLowerCase().includes(q))
    );
    renderMap(filtered);
    renderDistList(filtered);
  }
  document.getElementById('distSearch').addEventListener('input', filterDistributors);
  document.querySelectorAll('#continentFilters .pf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#continentFilters .pf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeContinent = btn.dataset.continent;
      filterDistributors();
    });
  });

  /* ============================================================
     DISTRIBUTOR APPLICATION FORM
     ============================================================ */
  const distributeForm = document.getElementById('distributeForm');
  const distributeSubmit = document.getElementById('distributeSubmit');
  distributeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    distributeSubmit.classList.add('loading');
    setTimeout(() => {
      distributeSubmit.classList.remove('loading');
      document.getElementById('formSuccess').classList.add('show');
      distributeForm.reset();
    }, 1400);
  });

  /* ============================================================
     GALLERY MASONRY + LIGHTBOX
     ============================================================ */
  const masonryGrid = document.getElementById('masonryGrid');
  let currentGallery = GALLERY;
  let lightboxIndex = 0;

  function renderGallery(filter = 'all') {
    currentGallery = GALLERY.filter(g => filter === 'all' || g.cat === filter);
    masonryGrid.innerHTML = currentGallery.map((g, i) => `
      <div class="masonry-item reveal in-view" data-index="${i}">
        <img src="${g.img}" alt="${g.caption}" loading="lazy">
        <div class="masonry-caption">${g.caption}</div>
      </div>`).join('');
  }
  renderGallery();

  document.querySelectorAll('.gallery-filters .pf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filters .pf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.gfilter);
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  function openLightbox(i) {
    lightboxIndex = i;
    lightboxImg.src = currentGallery[i].img;
    lightboxImg.alt = currentGallery[i].caption;
    lightbox.classList.add('open');
  }
  masonryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.masonry-item');
    if (item) openLightbox(parseInt(item.dataset.index, 10));
  });
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
  document.getElementById('lightboxNext').addEventListener('click', () => openLightbox((lightboxIndex + 1) % currentGallery.length));
  document.getElementById('lightboxPrev').addEventListener('click', () => openLightbox((lightboxIndex - 1 + currentGallery.length) % currentGallery.length));

  /* ============================================================
     TESTIMONIALS CAROUSEL
     ============================================================ */
  const testiTrack = document.getElementById('testiTrack');
  const testiDots = document.getElementById('testiDots');
  testiTrack.innerHTML = `<div class="testi-track-inner">${TESTIMONIALS.map(t => `
    <div class="testi-slide">
      <div class="testi-stars">★★★★★</div>
      <p class="testi-quote">"${t.quote}"</p>
      <p class="testi-name">${t.name}</p>
      <p class="testi-role">${t.role}</p>
    </div>`).join('')}</div>`;
  const testiInner = testiTrack.querySelector('.testi-track-inner');
  testiDots.innerHTML = TESTIMONIALS.map((_, i) => `<span class="testi-dot${i === 0 ? ' active' : ''}" data-i="${i}"></span>`).join('');
  let testiIndex = 0;
  function goToTesti(i) {
    testiIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    testiInner.style.transform = `translateX(-${testiIndex * 100}%)`;
    testiDots.querySelectorAll('.testi-dot').forEach((d, idx) => d.classList.toggle('active', idx === testiIndex));
  }
  document.getElementById('testiNext').addEventListener('click', () => goToTesti(testiIndex + 1));
  document.getElementById('testiPrev').addEventListener('click', () => goToTesti(testiIndex - 1));
  testiDots.addEventListener('click', (e) => { if (e.target.dataset.i) goToTesti(parseInt(e.target.dataset.i, 10)); });
  let testiAuto = setInterval(() => goToTesti(testiIndex + 1), 5000);

  /* ============================================================
     NEWS
     ============================================================ */
  const newsGrid = document.getElementById('newsGrid');
  NEWS.forEach(n => {
    const card = document.createElement('div');
    card.className = 'news-card reveal';
    card.innerHTML = `
      <img src="${n.img}" alt="${n.title}" loading="lazy">
      <div class="news-card-body">
        <span class="news-tag">${n.tag}</span>
        <h3>${n.title}</h3>
        <span class="news-date">${n.date}</span>
      </div>`;
    newsGrid.appendChild(card);
  });
  newsGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  const faqList = document.getElementById('faqList');
  FAQS.forEach((f, i) => {
    const item = document.createElement('div');
    item.className = 'faq-item';
    item.innerHTML = `
      <button class="faq-q">${f.q}</button>
      <div class="faq-a"><div class="faq-a-inner"><p>${f.a}</p></div></div>`;
    faqList.appendChild(item);
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqList.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ============================================================
     PRODUCT SEARCH OVERLAY
     ============================================================ */
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  searchToggle.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput.focus(), 300);
  });
  searchClose.addEventListener('click', () => searchOverlay.classList.remove('open'));
  searchOverlay.addEventListener('click', (e) => { if (e.target === searchOverlay) searchOverlay.classList.remove('open'); });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (!q) { searchResults.innerHTML = ''; return; }
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q) || p.flavors.some(f => f.toLowerCase().includes(q)));
    searchResults.innerHTML = matches.length
      ? matches.map(p => `<div class="search-result-item"><strong>${p.name}</strong><span>${p.cat} · ${p.price}</span></div>`).join('')
      : '<div class="search-result-item">No products found. Try "popcorn", "chinchin" or "chips".</div>';
  });

  /* ============================================================
     QUOTE MODAL
     ============================================================ */
  const quoteModal = document.getElementById('quoteModal');
  document.getElementById('quoteFab').addEventListener('click', () => quoteModal.classList.add('open'));
  document.getElementById('quoteClose').addEventListener('click', () => quoteModal.classList.remove('open'));
  quoteModal.addEventListener('click', (e) => { if (e.target === quoteModal) quoteModal.classList.remove('open'); });
  document.getElementById('quoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('quoteSuccess').classList.add('show');
    setTimeout(() => quoteModal.classList.remove('open'), 1600);
  });

  /* ============================================================
     NEWSLETTER
     ============================================================ */
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletterSuccess').classList.add('show');
    e.target.reset();
  });

  /* ============================================================
     SMOOTH ANCHOR SCROLL (account for fixed header)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        const target = document.querySelector(id);
        const offset = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

});
