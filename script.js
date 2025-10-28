// E-commerce Futurista - Sistema Completo
class NebulaStore {
    constructor() {
        this.products = [];
        this.cart = [];
        this.currentTheme = 'dark';
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.loadCart();
        this.initParticles();
        this.updateCartUI();
        console.log('🚀 Nebula Store inicializado');
    }

    // Productos de ejemplo épicos
    loadProducts() {
        this.products = [
            {
                id: 1,
                name: "Quantum Phone X",
                price: 999,
                category: "smartphone",
                description: "El smartphone del futuro con pantalla holográfica",
                icon: "fas fa-mobile-alt",
                badge: "Nuevo"
            },
            {
                id: 2,
                name: "Cosmic Laptop Pro",
                price: 1999,
                category: "laptop", 
                description: "Laptop gaming con GPU cuántica",
                icon: "fas fa-laptop",
                badge: "Popular"
            },
            {
                id: 3,
                name: "Nebula Watch",
                price: 399,
                category: "wearable",
                description: "Reloj inteligente con IA integrada",
                icon: "fas fa-clock",
                badge: "Oferta"
            },
            {
                id: 4,
                name: "Quantum Buds",
                price: 199,
                category: "audio",
                description: "Audífonos con cancelación cuántica de ruido",
                icon: "fas fa-headphones",
                badge: "Nuevo"
            },
            {
                id: 5,
                name: "Galaxy Tablet",
                price: 699,
                category: "smartphone",
                description: "Tablet con pantalla flexible OLED",
                icon: "fas fa-tablet-alt",
                badge: "Trending"
            },
            {
                id: 6,
                name: "Neural Headset",
                price: 299,
                category: "audio",
                description: "Auriculares de realidad virtual avanzada",
                icon: "fas fa-vr-cardboard",
                badge: "VR Ready"
            }
        ];
        
        this.renderProducts();
    }

    // Renderizar productos en el grid
    renderProducts(filter = 'all') {
        const grid = document.getElementById('productsGrid');
        const filteredProducts = filter === 'all' 
            ? this.products 
            : this.products.filter(p => p.category === filter);
        
        grid.innerHTML = filteredProducts.map(product => `
            <div class="product-card" data-category="${product.category}">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">$${product.price}</div>
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="store.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i>
                            Añadir
                        </button>
                        <button class="btn btn-primary" onclick="store.quickView(${product.id})">
                            <i class="fas fa-eye"></i>
                            Ver
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Sistema de carrito
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartUI();
        this.showNotification(`${product.name} añadido al carrito`, 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
        this.showNotification('Producto removido del carrito', 'error');
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    // UI del carrito
    updateCartUI() {
        const cartCount = document.querySelector('.cart-count');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        // Actualizar contador
        cartCount.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Actualizar items del carrito
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<div class="cart-empty">🛒 Tu carrito está vacío</div>';
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="${item.icon}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn" onclick="store.updateQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="store.updateQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="remove-btn" onclick="store.removeFromCart(${item.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        // Actualizar total
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    // Persistencia del carrito
    saveCart() {
        localStorage.setItem('nebulaCart', JSON.stringify(this.cart));
    }

    loadCart() {
        const savedCart = localStorage.getItem('nebulaCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    // Sistema de temas
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('nebulaTheme', this.currentTheme);
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('nebulaTheme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
            document.body.setAttribute('data-theme', this.currentTheme);
        }
    }

    // Filtros de productos
    setupFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderProducts(btn.dataset.filter);
            });
        });
    }

    // Búsqueda de productos
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filtered = this.products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            this.renderSearchResults(filtered);
        });
    }

    renderSearchResults(products) {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = products.map(product => `
            <div class="product-card">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">$${product.price}</div>
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="store.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i>
                            Añadir
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Vista rápida de producto (placeholder)
    quickView(productId) {
        const product = this.products.find(p => p.id === productId);
        this.showNotification(`Vista rápida: ${product.name}`, 'success');
        // Aquí podrías implementar un modal de vista rápida
    }

    // Sistema de notificaciones
    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('active');
        
        setTimeout(() => {
            notification.classList.remove('active');
        }, 3000);
    }

    // Partículas de fondo
    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: "#00f5ff" },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: true },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#b300ff",
                        opacity: 0.4,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" },
                        resize: true
                    }
                }
            });
        }
    }

    // Event listeners
    setupEventListeners() {
        // Toggle tema
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Toggle carrito
        document.getElementById('cartToggle').addEventListener('click', () => {
            this.toggleCart();
        });

        // Cerrar carrito
        document.getElementById('closeCart').addEventListener('click', () => {
            this.toggleCart();
        });

        // Overlay click
        document.getElementById('overlay').addEventListener('click', () => {
            this.toggleCart();
        });

        // Checkout
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.checkout();
        });

        // Filtros
        this.setupFilters();
        
        // Búsqueda
        this.setupSearch();
        
        // Cargar tema guardado
        this.loadTheme();
    }

    toggleCart() {
        const cart = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        cart.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('🛒 Tu carrito está vacío', 'error');
            return;
        }
        
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        this.showNotification(`¡Compra exitosa! Total: $${total.toFixed(2)}`, 'success');
        
        // Limpiar carrito después de compra
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
        this.toggleCart();
    }
}

// Inicializar la tienda cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.store = new NebulaStore();
});

// Función global para el botón de checkout
function checkout() {
    if (window.store) {
        window.store.checkout();
    }
}