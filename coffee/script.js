// script.js

// VARIABEL DOM
const cartButton = document.getElementById('cart-btn');
const modal = document.getElementById('cart-modal');
const closeButton = document.querySelector('.close-btn');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-btn');

// DATA KERANJANG
let cart = [];
let total = 0;

// FUNGSI 1: Simpan data keranjang ke browser
function saveCart() {
    localStorage.setItem('lunnoCart', JSON.stringify(cart));
}

// FUNGSI 2: Muat data keranjang dari browser saat start
function loadCart() {
    const storedCart = localStorage.getItem('lunnoCart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
}

// FUNGSI 3: UNTUK MENGUPDATE TAMPILAN KERANJANG
function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Keranjang masih kosong.</p>';
        cartButton.textContent = 'Keranjang (0)';
        cartTotalSpan.textContent = 'Rp 0';
        saveCart(); // Simpan keranjang kosong
        return;
    }

    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item-row');
        
        // Ambil harga dari string, hapus pemisah ribuan, lalu konversi ke angka
        const priceValue = parseInt(item.price.replace('Rp ', '').replace('.', ''));
        const subtotal = item.qty * priceValue;
        total += subtotal;

        itemElement.innerHTML = `
            <span>${item.name} (${item.qty}x)</span>
            <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalSpan.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    cartButton.textContent = `Keranjang (${cart.length})`;
    
    // Panggil fungsi simpan setiap kali keranjang berubah
    saveCart(); 
}

// FUNGSI 4: TAMBAHKAN KE KERANJANG
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.getAttribute('data-name');
        const productPrice = productCard.querySelector('.price').textContent; // Contoh: "Rp 25.000"

        const existingItem = cart.find(item => item.name === productName);

        if (existingItem) {
            existingItem.qty += 1; // Ubah quantity
        } else {
            cart.push({
                name: productName,
                price: productPrice, // Simpan harga dalam format string "Rp XXXXX"
                qty: 1
            });
        }

        updateCartDisplay();
        alert(`${productName} berhasil ditambahkan ke keranjang!`);
    });
});

// FUNGSI 5: MODAL (TAMPILKAN/SEMBUNYIKAN)
cartButton.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// FUNGSI 6: SIMULASI CHECKOUT
checkoutButton.addEventListener('click', () => {
    if (cart.length > 0) {
        saveCart(); // Pastikan keranjang tersimpan
        
        modal.style.display = 'none';
        
        alert('Untuk melanjutkan, Anda harus Login atau Mendaftar terlebih dahulu.');
        window.location.href = 'login.html'; 
    } else {
        alert('Keranjang Anda kosong. Silakan tambahkan item terlebih dahulu.');
    }
});

// Panggil fungsi muat data saat script diinisialisasi
loadCart(); 
updateCartDisplay();