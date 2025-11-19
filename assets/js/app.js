// ============================================
// GAMER STORE - MAIN APP
// ============================================

// STATE MANAGEMENT
const state = {
    currentLang: 'es',
    currentUser: null,
    isGuest: false,
    cart: [],
    filteredProducts: [],
    filters: {
        category: '',
        maxPrice: 2000,
        stock: '',
        search: ''
    }
};

// DOM ELEMENTS
const elements = {
    // Navbar
    cartBtn: document.getElementById('cartBtn'),
    authBtn: document.getElementById('authBtn'),
    cartCount: document.querySelector('.cart-count'),

    // Modals
    cartModal: document.getElementById('cartModal'),
    authModal: document.getElementById('authModal'),
    closeCart: document.getElementById('closeCart'),
    closeAuth: document.getElementById('closeAuth'),

    // Auth
    loginTab: document.getElementById('loginTab'),
    registerTab: document.getElementById('registerTab'),
    guestTab: document.getElementById('guestTab'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    guestForm: document.getElementById('guestForm'),
    guestBtn: document.getElementById('guestBtn'),

    // Language
    langEs: document.getElementById('langEs'),
    langEn: document.getElementById('langEn'),

    // Products
    productsGrid: document.getElementById('productsGrid'),
    categoryFilter: document.getElementById('categoryFilter'),
    priceFilter: document.getElementById('priceFilter'),
    priceValue: document.getElementById('priceValue'),
    stockFilter: document.getElementById('stockFilter'),
    searchInput: document.getElementById('searchInput'),
    clearFilters: document.getElementById('clearFilters'),
    noProducts: document.getElementById('noProducts'),
    cartItems: document.getElementById('cartItems'),
    totalPrice: document.getElementById('totalPrice'),

    // Footer
    footerCategories: document.getElementById('footerCategories')
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved data
    loadFromLocalStorage();

    // Setup event listeners
    setupEventListeners();

    // Populate categories
    populateCategories();

    // Display products
    displayProducts(productsData);

    // Set initial language
    setLanguage(state.currentLang);

    // Update UI
    updateCartCount();
    updateAuthUI();
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Cart
    elements.cartBtn.addEventListener('click', () => toggleModal(elements.cartModal));
    elements.closeCart.addEventListener('click', () => toggleModal(elements.cartModal));

    // Auth
    elements.authBtn.addEventListener('click', () => toggleModal(elements.authModal));
    elements.closeAuth.addEventListener('click', () => toggleModal(elements.authModal));

    // Auth Tabs
    elements.loginTab.addEventListener('click', showLoginForm);
    elements.registerTab.addEventListener('click', showRegisterForm);
    elements.guestTab.addEventListener('click', showGuestForm);

    // Auth Forms
    elements.loginForm.addEventListener('submit', handleLogin);
    elements.registerForm.addEventListener('submit', handleRegister);
    elements.guestBtn.addEventListener('click', handleGuestMode);

    // Language
    elements.langEs.addEventListener('click', () => changeLanguage('es'));
    elements.langEn.addEventListener('click', () => changeLanguage('en'));

    // Filters
    elements.categoryFilter.addEventListener('change', applyFilters);
    elements.priceFilter.addEventListener('change', applyFilters);
    elements.stockFilter.addEventListener('change', applyFilters);
    elements.searchInput.addEventListener('input', applyFilters);
    elements.clearFilters.addEventListener('click', resetFilters);

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === elements.cartModal) toggleModal(elements.cartModal);
        if (e.target === elements.authModal) toggleModal(elements.authModal);
    });
}

// ============================================
// MODAL FUNCTIONS
// ============================================
function toggleModal(modal) {
    modal.classList.toggle('show');
}

// ============================================
// AUTH FUNCTIONS
// ============================================
function showLoginForm() {
    switchTab('loginTab', 'loginForm');
}

function showRegisterForm() {
    switchTab('registerTab', 'registerForm');
}

function showGuestForm() {
    switchTab('guestTab', 'guestForm');
}

function switchTab(tabId, formId) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    // Deactivate all tabs
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected form
    document.getElementById(formId).classList.add('active');

    // Activate selected tab
    document.getElementById(tabId).classList.add('active');
}

function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (email && password) {
        state.currentUser = {
            email: email,
            name: email.split('@')[0]
        };
        state.isGuest = false;
        updateAuthUI();
        toggleModal(elements.authModal);
        showNotification(getTranslation('Login successful', 'Inicio de sesión exitoso'));
        e.target.reset();
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;

    if (password !== confirmPassword) {
        showNotification(getTranslation('Passwords do not match', 'Las contraseñas no coinciden'), 'error');
        return;
    }

    if (name && email && password) {
        state.currentUser = {
            name: name,
            email: email
        };
        state.isGuest = false;
        updateAuthUI();
        toggleModal(elements.authModal);
        showNotification(getTranslation('Account created successfully', 'Cuenta creada exitosamente'));
        e.target.reset();
    }
}

function handleGuestMode() {
    state.currentUser = null;
    state.isGuest = true;
    updateAuthUI();
    toggleModal(elements.authModal);
    showNotification(getTranslation('Browsing as guest', 'Navegando como invitado'));
}

function updateAuthUI() {
    const authText = elements.authBtn.querySelector('.auth-text');

    if (state.currentUser) {
        authText.textContent = state.currentUser.name;
        elements.authBtn.style.backgroundColor = 'var(--primary-color)';
    } else if (state.isGuest) {
        authText.textContent = getTranslation('Guest', 'Invitado');
        elements.authBtn.style.backgroundColor = 'var(--accent-color)';
    } else {
        authText.textContent = getTranslation('Login', 'Iniciar Sesión');
        elements.authBtn.style.backgroundColor = 'transparent';
    }
}

// ============================================
// LANGUAGE FUNCTIONS
// ============================================
function changeLanguage(lang) {
    state.currentLang = lang;
    setLanguage(lang);
    saveToLocalStorage();

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
}

function setLanguage(lang) {
    document.querySelectorAll('[data-es]').forEach(element => {
        if (element.dataset[lang + 'Placeholder'] !== undefined) {
            element.placeholder = element.dataset[lang + 'Placeholder'];
        } else if (element.dataset[lang] !== undefined) {
            element.textContent = element.dataset[lang];
        }
    });

    // Set initial active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

function getTranslation(en, es) {
    return state.currentLang === 'es' ? es : en;
}

// ============================================
// PRODUCTS FUNCTIONS
// ============================================
function populateCategories() {
    // Populate filter
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        option.dataset.es = cat;
        option.dataset.en = categoryTranslations[cat];
        elements.categoryFilter.appendChild(option);
    });

    // Populate footer
    categories.forEach(cat => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#';
        a.dataset.es = cat;
        a.dataset.en = categoryTranslations[cat];
        a.textContent = cat;
        a.addEventListener('click', (e) => {
            e.preventDefault();
            elements.categoryFilter.value = cat;
            applyFilters();
            document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
        });
        li.appendChild(a);
        elements.footerCategories.appendChild(li);
    });
}

function displayProducts(productsToDisplay) {
    elements.productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        elements.noProducts.style.display = 'block';
        return;
    }

    elements.noProducts.style.display = 'none';

    productsToDisplay.forEach(product => {
        const card = createProductCard(product);
        elements.productsGrid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const stockStatus = getStockStatus(product.stock);
    const name = state.currentLang === 'es' ? product.nameEs : product.name;

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${name}" onerror="this.src='https://via.placeholder.com/300x300?text=Image+Not+Found'">
        </div>
        <div class="product-info">
            <p class="product-category">${state.currentLang === 'es' ? product.category : categoryTranslations[product.category]}</p>
            <p class="product-name">${name}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <p class="product-stock ${stockStatus.class}">
                <i class="fas fa-box"></i> ${product.stock} ${getTranslation('units available', 'unidades disponibles')}
            </p>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i>
                    ${getTranslation('Add', 'Agregar')}
                </button>
                <button class="btn btn-secondary" onclick="viewProductDetails(${product.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

function getStockStatus(stock) {
    if (stock === 0) {
        return { class: 'stock-unavailable', text: getTranslation('Out of Stock', 'Agotado') };
    } else if (stock <= 5) {
        return { class: 'stock-limited', text: getTranslation('Limited Stock', 'Stock Limitado') };
    } else {
        return { class: 'stock-available', text: getTranslation('In Stock', 'Disponible') };
    }
}

function viewProductDetails(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        alert(`${product.name}\n\n${getTranslation('Price:', 'Precio:')} $${product.price}\n${getTranslation('Stock:', 'Stock:')} ${product.stock}`);
    }
}

// ============================================
// FILTERS FUNCTIONS
// ============================================
function applyFilters() {
    state.filters.category = elements.categoryFilter.value;
    state.filters.maxPrice = parseInt(elements.priceFilter.value);
    state.filters.stock = elements.stockFilter.value;
    state.filters.search = elements.searchInput.value.toLowerCase();

    // Update price display
    elements.priceValue.textContent = `$${state.filters.maxPrice}`;

    // Filter products
    state.filteredProducts = productsData.filter(product => {
        const matchCategory = !state.filters.category || product.category === state.filters.category;
        const matchPrice = product.price <= state.filters.maxPrice;
        const matchStock =
            !state.filters.stock ||
            (state.filters.stock === 'available' && product.stock > 0) ||
            (state.filters.stock === 'limited' && product.stock > 0 && product.stock <= 5);
        const matchSearch =
            !state.filters.search ||
            product.name.toLowerCase().includes(state.filters.search) ||
            product.nameEs.toLowerCase().includes(state.filters.search);

        return matchCategory && matchPrice && matchStock && matchSearch;
    });

    displayProducts(state.filteredProducts);
    saveToLocalStorage();
}

function resetFilters() {
    state.filters = {
        category: '',
        maxPrice: 2000,
        stock: '',
        search: ''
    };

    elements.categoryFilter.value = '';
    elements.priceFilter.value = 2000;
    elements.stockFilter.value = '';
    elements.searchInput.value = '';

    displayProducts(productsData);
    saveToLocalStorage();
}

// ============================================
// CART FUNCTIONS
// ============================================
function addToCart(productId) {
    if (!state.currentUser && !state.isGuest) {
        alert(getTranslation('Please login or continue as guest', 'Por favor inicia sesión o continúa como invitado'));
        toggleModal(elements.authModal);
        return;
    }

    const product = productsData.find(p => p.id === productId);
    if (!product || product.stock === 0) {
        showNotification(getTranslation('Product not available', 'Producto no disponible'), 'error');
        return;
    }

    const existingItem = state.cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showNotification(getTranslation('Not enough stock', 'No hay suficiente stock'), 'error');
            return;
        }
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification(getTranslation('Product added to cart', 'Producto agregado al carrito'));
    saveToLocalStorage();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCartItems();
    saveToLocalStorage();
}

function updateCartQuantity(productId, change) {
    const item = state.cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else if (item.quantity > item.stock) {
            item.quantity = item.stock;
            showNotification(getTranslation('Maximum stock reached', 'Stock máximo alcanzado'));
        }
        updateCartCount();
        displayCartItems();
        saveToLocalStorage();
    }
}

function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = count;
}

function displayCartItems() {
    elements.cartItems.innerHTML = '';

    if (state.cart.length === 0) {
        elements.cartItems.innerHTML = `<p class="empty-message">${getTranslation('Your cart is empty', 'Tu carrito está vacío')}</p>`;
        elements.totalPrice.textContent = '$0.00';
        return;
    }

    let total = 0;

    state.cart.forEach(item => {
        const name = state.currentLang === 'es' ? item.nameEs : item.name;
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <p class="cart-item-name">${name}</p>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
            <p style="margin: 0 10px; color: var(--primary-color); font-weight: bold;">$${itemTotal.toFixed(2)}</p>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        elements.cartItems.appendChild(cartItem);
    });

    elements.totalPrice.textContent = `$${total.toFixed(2)}`;
}

// ============================================
// NOTIFICATIONS
// ============================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'error' ? 'var(--error)' : 'var(--success)'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ============================================
// LOCAL STORAGE
// ============================================
function saveToLocalStorage() {
    localStorage.setItem('gamerstore_language', state.currentLang);
    localStorage.setItem('gamerstore_cart', JSON.stringify(state.cart));
    if (state.currentUser) {
        localStorage.setItem('gamerstore_user', JSON.stringify(state.currentUser));
    }
}

function loadFromLocalStorage() {
    const savedLang = localStorage.getItem('gamerstore_language');
    if (savedLang) {
        state.currentLang = savedLang;
    }

    const savedCart = localStorage.getItem('gamerstore_cart');
    if (savedCart) {
        state.cart = JSON.parse(savedCart);
    }

    const savedUser = localStorage.getItem('gamerstore_user');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
    }
}

// ============================================
// CART MODAL DISPLAY
// ============================================
elements.cartBtn.addEventListener('click', () => {
    displayCartItems();
});

// Initialize cart display when opening modal
const observer = new MutationObserver(() => {
    if (elements.cartModal.classList.contains('show')) {
        displayCartItems();
    }
});

observer.observe(elements.cartModal, { attributes: true, attributeFilter: ['class'] });

// ============================================
// COUPON SYSTEM
// ============================================
const state_coupon = {
    appliedCoupon: null,
    discount: 0,
    discountType: 'percentage'
};

function setupCouponListeners() {
    const couponInput = document.getElementById('couponInput');
    const applyCouponBtn = document.getElementById('applyCouponBtn');

    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            applyCoupon(couponInput.value.toUpperCase());
        });
    }

    if (couponInput) {
        couponInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                applyCoupon(couponInput.value.toUpperCase());
            }
        });
    }
}

function applyCoupon(code) {
    const coupon = couponsData.find(c => c.code === code);
    const messageEl = document.getElementById('couponMessage');

    if (!coupon) {
        showCouponMessage('Código de cupón inválido', 'error');
        return;
    }

    if (!coupon.isActive) {
        showCouponMessage('Este cupón ya no está activo', 'error');
        return;
    }

    if (coupon.usesRemaining <= 0) {
        showCouponMessage('Este cupón ya no tiene usos disponibles', 'error');
        return;
    }

    if (new Date() > new Date(coupon.expiresAt)) {
        showCouponMessage('Este cupón ha expirado', 'error');
        return;
    }

    const total = calculateCartTotal();
    if (total < coupon.minPurchase) {
        showCouponMessage(`Compra mínima requerida: $${coupon.minPurchase.toFixed(2)}`, 'error');
        return;
    }

    // Apply coupon
    state_coupon.appliedCoupon = coupon;
    state_coupon.discount = coupon.discount;
    state_coupon.discountType = coupon.type;

    const discountMsg = coupon.type === 'percentage'
        ? `${coupon.discount}% de descuento aplicado`
        : `$${coupon.discount.toFixed(2)} de descuento aplicado`;

    showCouponMessage(discountMsg, 'success');
    displayCartItems();
    updateTotalWithDiscount();
}

function showCouponMessage(message, type) {
    const messageEl = document.getElementById('couponMessage');
    if (!messageEl) return;

    messageEl.textContent = message;
    messageEl.className = `coupon-message ${type}`;
    messageEl.style.display = 'block';

    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 4000);
}

function removeCoupon() {
    state_coupon.appliedCoupon = null;
    state_coupon.discount = 0;
    state_coupon.discountType = 'percentage';
    document.getElementById('couponInput').value = '';
    updateTotalWithDiscount();
    displayCartItems();
}

function calculateDiscount(total) {
    if (!state_coupon.appliedCoupon) return 0;

    if (state_coupon.discountType === 'percentage') {
        return (total * state_coupon.discount) / 100;
    } else {
        return state_coupon.discount;
    }
}

function calculateCartTotal() {
    let total = 0;
    state.cart.forEach(item => {
        total += item.price * item.quantity;
    });
    return total;
}

function updateTotalWithDiscount() {
    const subtotal = calculateCartTotal();
    const discount = calculateDiscount(subtotal);
    const total = subtotal - discount;

    const subtotalEl = document.getElementById('subtotalPrice');
    const discountEl = document.getElementById('discountPrice');
    const totalEl = document.getElementById('totalPrice');
    const discountRow = document.getElementById('discountRow');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    if (discount > 0) {
        if (discountRow) discountRow.style.display = 'block';
        if (discountEl) discountEl.textContent = `-$${discount.toFixed(2)}`;
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }

    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// ============================================
// PAYMENT METHODS
// ============================================
function setupPaymentMethodListener() {
    const paymentSelect = document.getElementById('paymentMethod');

    if (paymentSelect) {
        paymentSelect.addEventListener('change', (e) => {
            handlePaymentMethodChange(e.target.value);
        });
    }
}

function handlePaymentMethodChange(method) {
    const methodData = paymentMethods.find(m => m.id === method);
    if (!methodData) return;

    // Show payment info
    if (methodData.fees > 0) {
        const total = calculateCartTotal();
        const feeAmount = (total * methodData.fees) / 100;
        showNotification(
            `Comisión de ${methodData.fees}% será añadida: $${feeAmount.toFixed(2)}`,
            'info'
        );
    }

    // Save selected payment method
    localStorage.setItem('selectedPaymentMethod', method);
}

function getPaymentMethodInfo(methodId) {
    return paymentMethods.find(m => m.id === methodId);
}

// ============================================
// CHECKOUT PROCESS
// ============================================
function setupCheckoutListener() {
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            handleCheckout();
        });
    }
}

function handleCheckout() {
    if (state.cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }

    const paymentSelect = document.getElementById('paymentMethod');
    if (!paymentSelect.value) {
        showNotification('Por favor selecciona un método de pago', 'error');
        return;
    }

    const paymentMethod = getPaymentMethodInfo(paymentSelect.value);
    const subtotal = calculateCartTotal();
    const discount = calculateDiscount(subtotal);
    const total = subtotal - discount;
    const fee = (total * paymentMethod.fees) / 100;
    const finalTotal = total + fee;

    // Show checkout summary
    const orderSummary = `
        Orden de Compra
        ================
        Subtotal: $${subtotal.toFixed(2)}
        ${discount > 0 ? `Descuento: -$${discount.toFixed(2)}` : ''}
        ${fee > 0 ? `Comisión: +$${fee.toFixed(2)}` : ''}
        Total Final: $${finalTotal.toFixed(2)}
        
        Método de Pago: ${paymentMethod.name}
        Tiempo de procesamiento: ${paymentMethod.processingTime}
    `;

    // In a real application, this would process payment
    // For now, just show confirmation
    setTimeout(() => {
        showNotification('¡Compra realizada exitosamente! Revisa tu email para los detalles.', 'success');
        state.cart = [];
        state_coupon.appliedCoupon = null;
        saveToLocalStorage();
        toggleModal(elements.cartModal);
        displayCartItems();
        updateCartCount();
    }, 500);
}

// ============================================
// MODIFY displayCartItems to show discount
// ============================================
const originalDisplayCartItems = displayCartItems;
displayCartItems = function () {
    originalDisplayCartItems.call(this);
    setupCouponListeners();
    setupPaymentMethodListener();
    setupCheckoutListener();
    updateTotalWithDiscount();
};

// Update cart display whenever it changes
const originalUpdateCartQuantity = updateCartQuantity;
updateCartQuantity = function (productId, change) {
    originalUpdateCartQuantity.call(this, productId, change);
    updateTotalWithDiscount();
};

const originalAddToCart = addToCart;
addToCart = function (productId) {
    originalAddToCart.call(this, productId);
    updateTotalWithDiscount();
};

const originalRemoveFromCart = removeFromCart;
removeFromCart = function (productId) {
    originalRemoveFromCart.call(this, productId);
    updateTotalWithDiscount();
};
