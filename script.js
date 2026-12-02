
// DATA PRODUK FOODIE
const products = [
    {
        id: 1,
        name: "Classic Burger",
        category: "Makanan",
        price: 25000,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        desc: "Burger lezat dengan daging juicy."
    },
    {
        id: 2,
        name: "Pizza Cheese",
        category: "Makanan",
        price: 45000,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        desc: "Pizza keju dengan topping melimpah."
    },
    {
        id: 3,
        name: "Chicken Rice",
        category: "Makanan",
        price: 28000,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
        desc: "Nasi hangat dengan ayam pilihan."
    },
    {
        id: 4,
        name: "Matcha Latte",
        category: "Minuman",
        price: 18000,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500",
        desc: "Matcha creamy dan menyegarkan."
    },
    {
        id: 5,
        name: "Iced Coffee",
        category: "Minuman",
        price: 15000,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
        desc: "Kopi susu dingin kekinian."
    },
    {
        id: 6,
        name: "Strawberry Milk",
        category: "Minuman",
        price: 17000,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
        desc: "Susu strawberry yang segar."
    },
    {
        id: 7,
        name: "French Fries",
        category: "Camilan",
        price: 14000,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        desc: "Kentang goreng renyah."
    },
    {
        id: 8,
        name: "Chicken Nugget",
        category: "Camilan",
        price: 16000,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
        desc: "Camilan ayam gurih."
    },
    {
        id: 9,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 22000,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
        desc: "Kue cokelat lembut."
    },
    {
        id: 10,
        name: "Ice Cream",
        category: "Dessert",
        price: 12000,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500",
        desc: "Es krim manis dan creamy."
    }
];

// FORMAT RUPIAH
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// DATA KERANJANG
let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];
let currentCategory = "Semua";

// SIMPAN KERANJANG
function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
}

// TAMPILKAN PRODUK
function displayProducts(data) {
    const container = document.getElementById("product-list");

    if (data.length === 0) {
        container.innerHTML =
            '<div class="empty">Maaf, makanan tidak ditemukan 😥</div>';
        return;
    }

    container.innerHTML = data.map(product => `
        <div class="product-card">
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy"
                 onerror="this.src='https://placehold.co/500x300?text=Foodie'">

            <h3>${product.name}</h3>
            <p>${product.desc}</p>

            <div class="product-bottom">
                <span class="price">${formatRupiah(product.price)}</span>
                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    + Tambah
                </button>
            </div>
        </div>
    `).join("");
}

// FILTER KATEGORI
function filterMenu(category, button) {
    currentCategory = category;

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    searchMenu();
}

// PENCARIAN PRODUK
function searchMenu() {
    const keyword = document.getElementById("search")
        .value.toLowerCase();

    const filtered = products.filter(product => {
        const matchCategory =
            currentCategory === "Semua" ||
            product.category === currentCategory;

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.desc.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
    });

    displayProducts(filtered);
}

// TAMBAHKAN KE KERANJANG
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    saveCart();
    updateCart();

    alert(product.name + " berhasil ditambahkan!");
}

// HITUNG TOTAL
function getTotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.qty;
    }, 0);
}

// UPDATE KERANJANG
function updateCart() {
    const count = cart.reduce((total, item) => {
        return total + item.qty;
    }, 0);

    document.getElementById("cart-count").textContent = count;

    const container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML =
            '<p class="empty">Keranjang masih kosong 🛒</p>';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <b>${item.name}</b><br>
                    <small>${formatRupiah(item.price)}</small>
                </div>

                <div class="quantity">
                    <button onclick="changeQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }

    document.getElementById("cart-total").textContent =
        formatRupiah(getTotal());

    const checkoutButton =
        document.querySelector("#cart-modal .main-btn");

    checkoutButton.disabled = cart.length === 0;
    checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";
}

// UBAH JUMLAH PESANAN
function changeQty(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    updateCart();
}

// BUKA KERANJANG
function openCart() {
    updateCart();
    document.getElementById("cart-modal").classList.add("show");
}

function closeCart() {
    document.getElementById("cart-modal").classList.remove("show");
}

// BUKA CHECKOUT
function openCheckout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    closeCart();
    document.getElementById("checkout-modal").classList.add("show");
}

function closeCheckout() {
    document.getElementById("checkout-modal").classList.remove("show");
}

// PROSES PEMESANAN
document.getElementById("checkout-form")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const name =
        document.getElementById("customer-name").value.trim();

    const phone =
        document.getElementById("customer-phone").value.trim();

    const address =
        document.getElementById("customer-address").value.trim();

    const payment =
        document.getElementById("payment").value;

    if (!name || !phone || !address) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    if (!/^[0-9+\-\s]{9,16}$/.test(phone)) {
        alert("Nomor WhatsApp tidak valid!");
        return;
    }

    const order = {
        orderId: "FD" + Date.now(),
        customer: name,
        phone: phone,
        address: address,
        payment: payment,
        items: [...cart],
        total: getTotal(),
        date: new Date().toLocaleString("id-ID")
    };

    // SIMPAN RIWAYAT PESANAN
    let orders = JSON.parse(
        localStorage.getItem("foodieOrders")
    ) || [];

    orders.push(order);

    localStorage.setItem(
        "foodieOrders",
        JSON.stringify(orders)
    );

    alert(
        "Pesanan berhasil dibuat! 🎉\n\n" +
        "Nomor pesanan: " + order.orderId + "\n" +
        "Nama: " + name + "\n" +
        "Total: " + formatRupiah(order.total) + "\n" +
        "Pembayaran: " + payment
    );

    cart = [];
    saveCart();
    updateCart();

    closeCheckout();
    document.getElementById("checkout-form").reset();
});

// TAMPILKAN PRODUK SAAT WEBSITE DIBUKA
displayProducts(products);
updateCart();
