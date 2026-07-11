// LMC Marketplace - Main JavaScript

// Theme Management
function initTheme() {
    const saved = localStorage.getItem('lmc-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('lmc-theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('mainNav');
    if (btn && nav) {
        btn.addEventListener('click', () => {
            nav.classList.toggle('open');
            const icon = btn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
}

// Slideshow
let currentSlide = 0;
const totalSlides = 5;
let slideInterval;

function initSlideshow() {
    const dotsContainer = document.getElementById('slideDots');
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.onclick = () => goToSlide(i);
            dotsContainer.appendChild(dot);
        }
    }
    startSlideAutoplay();
}

function changeSlide(dir) {
    currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
    updateSlide();
    resetSlideAutoplay();
}

function goToSlide(n) {
    currentSlide = n;
    updateSlide();
    resetSlideAutoplay();
}

function updateSlide() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function startSlideAutoplay() {
    slideInterval = setInterval(() => changeSlide(1), 5000);
}

function resetSlideAutoplay() {
    clearInterval(slideInterval);
    startSlideAutoplay();
}

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Format currency
function formatPrice(price) {
    return '₦' + Number(price).toLocaleString('en-NG');
}

// Render product card
function renderProductCard(item, catKey) {
    const discount = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
    const starsHtml = renderStars(item.rating);
    return `
        <div class="product-card" onclick="viewProduct('${item.id}')">
            <div class="product-image">
                ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : ''}
                <button class="product-wishlist" onclick="event.stopPropagation(); toggleWishlist('${item.id}', this)">
                    <i class="far fa-heart"></i>
                </button>
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400/FF6B35/ffffff?text=LMC'">
            </div>
            <div class="product-info">
                <div class="product-brand">${item.brand || ''}</div>
                <div class="product-name">${item.name}</div>
                <div class="product-rating">
                    <span class="stars">${starsHtml}</span>
                    <span class="review-count">(${item.reviews || 0})</span>
                </div>
                <div class="product-price">
                    <span class="current">${formatPrice(item.price)}</span>
                    ${item.oldPrice > item.price ? `<span class="original">${formatPrice(item.oldPrice)}</span>` : ''}
                </div>
                <button class="product-add-cart" onclick="event.stopPropagation(); addToCart('${item.id}')">
                    <i class="fas fa-cart-plus"></i> <span>Add to Cart</span>
                </button>
            </div>
        </div>
    `;
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '⯨' : '') + '☆'.repeat(empty);
}

// Wishlist toggle
function toggleWishlist(id, btn) {
    const wishlist = JSON.parse(localStorage.getItem('lmc-wishlist') || '[]');
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
        showToast('Removed from wishlist', 'info');
    } else {
        wishlist.push(id);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast('Added to wishlist!', 'success');
    }
    localStorage.setItem('lmc-wishlist', JSON.stringify(wishlist));
}

// View product detail
function viewProduct(id) {
    localStorage.setItem('lmc-current-product', id);
    window.location.href = 'pages/product.html?id=' + id;
}

// Search products
function searchProducts() {
    const q = document.getElementById('searchInput').value.trim();
    if (q) {
        window.location.href = 'pages/marketplace.html?search=' + encodeURIComponent(q);
    }
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('lmc-cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cartCount');
    if (el) el.textContent = count;
}

// Render homepage category grids
function renderHomepageCategories() {
    const categories = ['phones', 'tv', 'appliances', 'sneakers', 'fashion', 'home', 'computing', 'games'];
    categories.forEach(cat => {
        const grid = document.getElementById(cat + 'Grid');
        if (grid && PRODUCT_DATA[cat]) {
            const items = PRODUCT_DATA[cat].items.slice(0, 6);
            grid.innerHTML = items.map(item => renderProductCard(item, cat)).join('');
        }
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initSlideshow();
    renderHomepageCategories();
    updateCartCount();
    
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchProducts();
        });
    }
});
