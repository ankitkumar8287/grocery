// ============================================================
// 1. DEFAULT PRODUCT INVENTORY (Linked to your local image/ folder)
// ============================================================
let productsData = [
    { id: 1, name: "Fresh Orange", category: "Fruits", price: 80, oldPrice: 120, img: "image/product-1.png", rating: 5 },
    { id: 2, name: "Fresh Onion", category: "Vegetables", price: 35, oldPrice: 50, img: "image/product-2.png", rating: 4.5 },
    { id: 3, name: "Fresh Meat", category: "Meat", price: 380, oldPrice: 450, img: "image/product-3.png", rating: 5 },
    { id: 4, name: "Fresh Cabbage", category: "Vegetables", price: 40, oldPrice: 60, img: "image/product-4.png", rating: 4.5 },
    { id: 5, name: "Fresh Potato", category: "Vegetables", price: 30, oldPrice: 45, img: "image/product-5.png", rating: 5 },
    { id: 6, name: "Fresh Avocado", category: "Fruits", price: 160, oldPrice: 220, img: "image/product-6.png", rating: 4.5 },
    { id: 7, name: "Fresh Carrot", category: "Vegetables", price: 45, oldPrice: 65, img: "image/product-7.png", rating: 5 },
    { id: 8, name: "Green Lemon", category: "Fruits", price: 25, oldPrice: 40, img: "image/product-8.png", rating: 4.5 }
];

// Persistent Cart and Orders stored in LocalStorage
let cart = JSON.parse(localStorage.getItem('grocery_cart')) || [];
let orders = JSON.parse(localStorage.getItem('grocery_orders')) || [];

// ============================================================
// 2. HEADER INTERACTIVE POPUPS (Search, Cart, Login, Menu)
// ============================================================
let searchForm = document.querySelector('#search-form');
let shoppingCart = document.querySelector('#shopping-cart');
let loginForm = document.querySelector('#login-form');
let navbar = document.querySelector('.navbar');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#cart-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
}

// Close all popups on scroll
window.onscroll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

// ============================================================
// 3. RENDER PRODUCTS DYNAMICALLY
// ============================================================
function renderProducts(items) {
    const container = document.getElementById('products-grid');
    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; font-size:1.8rem; color:#666;">No products found!</p>`;
        return;
    }

    items.forEach(prod => {
        container.innerHTML += `
            <div class="box">
                <img src="${prod.img}" alt="${prod.name}">
                <h3>${prod.name}</h3>
                <div class="price">₹${prod.price}/- <span>₹${prod.oldPrice}/-</span></div>
                <div class="stars">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                </div>
                <button class="btn" onclick="addToCart(${prod.id})">Add To Cart</button>
            </div>
        `;
    });
}

// Live search filtering
function filterLiveProducts() {
    const val = document.getElementById('search-box').value.toLowerCase();
    const filtered = productsData.filter(p => p.name.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
    renderProducts(filtered);
}

// Filter by Category Click
function filterByCat(cat) {
    const filtered = productsData.filter(p => p.category.toLowerCase() === cat.toLowerCase());
    renderProducts(filtered);
}

// ============================================================
// 4. SHOPPING CART LOGIC (With LocalStorage Persistence)
// ============================================================
function addToCart(productId) {
    const item = productsData.find(p => p.id === productId);
    const existing = cart.find(c => c.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
    shoppingCart.classList.add('active'); // Slide-in cart
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const badge = document.getElementById('cart-badge');
    const totalEl = document.getElementById('cart-total-price');

    container.innerHTML = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding: 2rem 0; font-size:1.4rem; color:#888;">Your cart is empty!</p>`;
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            count += item.qty;

            container.innerHTML += `
                <div class="box">
                    <i class="fas fa-trash" onclick="removeFromCart(${index})"></i>
                    <img src="${item.img}" alt="${item.name}">
                    <div class="content">
                        <h3>${item.name}</h3>
                        <span class="price">₹${item.price}/-</span>
                        <span class="quantity">Qty : ${item.qty}</span>
                    </div>
                </div>
            `;
        });
    }

    badge.innerText = count;
    totalEl.innerText = `₹${total}/-`;
    localStorage.setItem('grocery_cart', JSON.stringify(cart));
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Checkout order
function processCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add groceries before checkout.");
        return;
    }

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        itemsCount: cart.reduce((acc, item) => acc + item.qty, 0),
        total: document.getElementById('cart-total-price').innerText,
        status: 'Order Placed (Cash on Delivery)'
    };

    orders.unshift(newOrder);
    localStorage.setItem('grocery_orders', JSON.stringify(orders));

    cart = [];
    updateCartUI();
    shoppingCart.classList.remove('active');

    alert(`🎉 Order Placed Successfully!

Order ID: ${orderId}
Payment Mode: Cash On Delivery
Your groceries will arrive in 20-30 minutes.`);
    toggleOrdersModal();
}

// ============================================================
// 5. SWIPER SLIDERS (Categories & Reviews - Mouse & Touch Drag)
// ============================================================
var swiperCategories = new Swiper(".categories-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

var swiperReview = new Swiper(".review-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

// ============================================================
// 6. SELLER PORTAL & MY ORDERS MODALS
// ============================================================
function toggleSellerModal() {
    document.getElementById('sellerModal').classList.toggle('active');
}

function toggleOrdersModal() {
    const modal = document.getElementById('ordersModal');
    const content = document.getElementById('orders-list-content');
    modal.classList.toggle('active');

    content.innerHTML = "";
    if (orders.length === 0) {
        content.innerHTML = `<p style="padding:2rem 0; font-size:1.4rem; color:#888;">No orders placed yet!</p>`;
    } else {
        orders.forEach(o => {
            content.innerHTML += `
                <div class="order-card">
                    <h4>${o.id} <span style="float:right; color:#27ae60; font-size:1.3rem;">${o.status}</span></h4>
                    <p>Date: ${o.date} | Total Items: ${o.itemsCount}</p>
                    <p style="font-weight:bold; color:#ff7800; font-size:1.5rem; margin-top:.3rem;">Total Paid: ${o.total}</p>
                </div>
            `;
        });
    }
}

// Seller Add Product Logic (Demo for college viva)
function handleSellerAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById('newProdName').value;
    const cat = document.getElementById('newProdCategory').value;
    const price = Number(document.getElementById('newProdPrice').value);
    const oldPrice = Number(document.getElementById('newProdOldPrice').value);
    const img = document.getElementById('newProdImage').value;

    const newProduct = {
        id: Date.now(),
        name: name,
        category: cat,
        price: price,
        oldPrice: oldPrice,
        img: img,
        rating: 5
    };

    productsData.unshift(newProduct);
    renderProducts(productsData);
    document.getElementById('sellerAddForm').reset();
    toggleSellerModal();

    alert(`✅ Product "${name}" successfully added to live store by Seller!`);
}

// ============================================================
// 7. USER & SELLER AUTH LOGIC
// ============================================================
let isSignUpMode = false;

function switchAuthMode() {
    isSignUpMode = !isSignUpMode;
    const title = document.getElementById('auth-title');
    const btn = document.getElementById('authSubmitBtn');
    const toggleText = document.getElementById('toggleAuthModeText');

    if (isSignUpMode) {
        title.innerText = "Register Now";
        btn.value = "Create Account";
        toggleText.innerHTML = `Already have an account? <a href="javascript:void(0)" onclick="switchAuthMode()">Login now</a>`;
    } else {
        title.innerText = "Login Now";
        btn.value = "Login Now";
        toggleText.innerHTML = `Don't have an account? <a href="javascript:void(0)" onclick="switchAuthMode()">Create now</a>`;
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const role = document.querySelector('input[name="authRole"]:checked').value;
    const email = document.getElementById('authEmail').value;

    if (isSignUpMode) {
        alert(`Account created successfully as ${role} for ${email}! Please login.`);
        switchAuthMode();
    } else {
        alert(`Welcome back! Successfully logged in as ${role} (${email}).`);
        loginForm.classList.remove('active');
        if (role === 'Seller') {
            toggleSellerModal();
        }
    }
}

// Initial Catalog Render
renderProducts(productsData);
updateCartUI();
