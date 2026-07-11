// LMC Marketplace - Cart System

// Add to cart
function addToCart(id, qty = 1) {
    const cart = JSON.parse(localStorage.getItem('lmc-cart') || '[]');
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id, qty });
    }
    localStorage.setItem('lmc-cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Added to cart!', 'success');
}

// Remove from cart
function removeFromCart(id) {
    const cart = JSON.parse(localStorage.getItem('lmc-cart') || '[]');
    const filtered = cart.filter(item => item.id !== id);
    localStorage.setItem('lmc-cart', JSON.stringify(filtered));
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
}

// Update quantity
function updateCartQty(id, qty) {
    if (qty < 1) return removeFromCart(id);
    const cart = JSON.parse(localStorage.getItem('lmc-cart') || '[]');
    const item = cart.find(i => i.id === id);
    if (item) item.qty = qty;
    localStorage.setItem('lmc-cart', JSON.stringify(cart));
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
}

// Get cart with full product details
function getCartWithDetails() {
    const cart = JSON.parse(localStorage.getItem('lmc-cart') || '[]');
    return cart.map(c => {
        const product = window.MarketplaceData.getById(c.id);
        return product ? { ...c, product } : null;
    }).filter(Boolean);
}

// Get cart totals
function getCartTotals() {
    const items = getCartWithDetails();
    const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const delivery = subtotal > 50000 ? 0 : 2500;
    const total = subtotal + delivery;
    return { items, subtotal, delivery, total };
}

// Clear cart
function clearCart() {
    localStorage.setItem('lmc-cart', '[]');
    updateCartCount();
}
