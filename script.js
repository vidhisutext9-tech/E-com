// 1. PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Silver Mist",
        category: "Indoor Plant",
        price: 92.00,
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800",
        badge: "New Arrival"
    },
    {
        id: 2,
        name: "Golden Glow",
        category: "Indoor Plant",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=800",
        badge: "Popular"
    },
    {
        id: 3,
        name: "Desert Bloom",
        category: "Cactus",
        price: 70.00,
        image: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?q=80&w=800",
        badge: ""
    }
];


// 3. FUNCTIONS
function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(p => `
        <div class="group bg-white border border-gray-100 rounded-3xl p-4 transition-all duration-300 hover:shadow-xl">
            <div class="relative overflow-hidden rounded-2xl aspect-square mb-6 bg-gray-50">
                ${p.badge ? `<span class="absolute top-4 left-4 z-10 bg-white text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase shadow-sm">${p.badge}</span>` : ''}
                <img src="${p.image}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                <button onclick="addToCart()" class="absolute bottom-4 right-4 bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-green-600 hover:text-white transition-colors">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <div class="flex justify-between items-center px-2">
                <div>
                    <p class="text-[10px] text-green-600 font-bold uppercase tracking-wider mb-1">${p.category}</p>
                    <h3 class="font-bold text-lg">${p.name}</h3>
                </div>
                <p class="font-bold text-gray-900">$${p.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

function renderTestimonials() {
    const grid = document.getElementById('testimonial-grid');
    grid.innerHTML = testimonials.map(t => `
        <div class="bg-white p-10 rounded-3xl shadow-sm text-left border border-gray-100">
            <i class="fas fa-quote-left text-green-200 text-4xl mb-6 block"></i>
            <p class="text-gray-600 italic mb-8">${t.text}</p>
            <div>
                <h4 class="font-bold text-gray-900">${t.name}</h4>
                <p class="text-xs text-gray-400">${t.role}</p>
            </div>
        </div>
    `).join('');
}

let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert("Plant added to your cart!");
}

function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// 4. INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderTestimonials();
});