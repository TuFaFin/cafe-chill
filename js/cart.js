// ========== CART MANAGEMENT ==========

// Cart array - loaded from localStorage
let cart = [];

// Initialize cart on page load
$(document).ready(function() {
    loadCart();
    if (window.location.pathname.includes('cart.html')) {
        displayCart();
        updateCartSummary();
    }
});

// ========== LOAD CART FROM LOCALSTORAGE ==========
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartCount();
}

// ========== SAVE CART TO LOCALSTORAGE ==========
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// ========== ADD TO CART ==========
function addToCart(id, name, price, image = '') {
    // Check if product already exists
    const existingProduct = cart.find(item => item.id === id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1,
            image: image || 'https://via.placeholder.com/100'
        });
    }
    
    saveCart();
    showNotification('Đã thêm vào giỏ hàng!');
    
    // Refresh cart display if on cart page
    if (window.location.pathname.includes('cart.html')) {
        displayCart();
        updateCartSummary();
    }
}

// ========== REMOVE FROM CART ==========
function removeFromCart(id) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
        displayCart();
        updateCartSummary();
        showNotification('Đã xóa khỏi giỏ hàng!');
    }
}

// ========== UPDATE QUANTITY ==========
function updateQuantity(id, change) {
    const product = cart.find(item => item.id === id);
    
    if (product) {
        product.quantity += change;
        
        // Remove if quantity is 0
        if (product.quantity <= 0) {
            removeFromCart(id);
            return;
        }
        
        saveCart();
        displayCart();
        updateCartSummary();
    }
}

// ========== UPDATE CART COUNT BADGE ==========
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cart-count').text(totalItems);
}

// ========== DISPLAY CART ITEMS ==========
function displayCart() {
    const cartContainer = $('#cart-items');
    
    if (!cartContainer.length) return;
    
    if (cart.length === 0) {
        cartContainer.html(`
            <div class="empty-cart text-center py-5">
                <i class="fas fa-shopping-cart fa-5x text-muted mb-3"></i>
                <h3>Giỏ hàng trống</h3>
                <p class="text-muted">Hãy thêm sản phẩm vào giỏ hàng!</p>
                <a href="menu.html" class="btn btn-brown mt-3">
                    <i class="fas fa-arrow-left"></i> Tiếp tục mua sắm
                </a>
            </div>
        `);
        return;
    }
    
    let html = '<div class="table-responsive">';
    html += '<table class="table table-hover">';
    html += '<thead>';
    html += '<tr>';
    html += '<th>Sản phẩm</th>';
    html += '<th>Đơn giá</th>';
    html += '<th>Số lượng</th>';
    html += '<th>Tổng</th>';
    html += '<th>Xóa</th>';
    html += '</tr>';
    html += '</thead>';
    html += '<tbody>';
    
    cart.forEach(item => {
        const total = item.price * item.quantity;
        html += `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="cart-item-info">
                            <h6 class="mb-0">${item.name}</h6>
                        </div>
                    </div>
                </td>
                <td>${formatPrice(item.price)}</td>
                <td>
                    <div class="quantity-control">
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-3">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </td>
                <td class="fw-bold">${formatPrice(total)}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody>';
    html += '</table>';
    html += '</div>';
    
    cartContainer.html(html);
}

// ========== UPDATE CART SUMMARY ==========
function updateCartSummary() {
    const summaryContainer = $('#cart-summary');
    
    if (!summaryContainer.length) return;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 20000 : 0;
    const discount = subtotal > 200000 ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;
    
    let html = '<div class="card">';
    html += '<div class="card-body">';
    html += '<h5 class="card-title mb-4">Tổng đơn hàng</h5>';
    html += `
        <div class="d-flex justify-content-between mb-2">
            <span>Tạm tính:</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="d-flex justify-content-between mb-2">
            <span>Phí giao hàng:</span>
            <span>${formatPrice(shipping)}</span>
        </div>
    `;
    
    if (discount > 0) {
        html += `
            <div class="d-flex justify-content-between mb-2 text-success">
                <span>Giảm giá:</span>
                <span>-${formatPrice(discount)}</span>
            </div>
        `;
    }
    
    html += '<hr>';
    html += `
        <div class="d-flex justify-content-between mb-3">
            <strong>Tổng cộng:</strong>
            <strong class="text-brown">${formatPrice(total)}</strong>
        </div>
        <button class="btn btn-brown w-100" onclick="checkout()">
            <i class="fas fa-credit-card"></i> Thanh toán
        </button>
        <a href="menu.html" class="btn btn-outline-secondary w-100 mt-2">
            <i class="fas fa-arrow-left"></i> Tiếp tục mua
        </a>
    `;
    
    html += '</div>';
    html += '</div>';
    
    summaryContainer.html(html);
}

// ========== CHECKOUT ==========
function checkout() {
    if (cart.length === 0) {
        alert('Giỏ hàng trống!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 20000;
    const discount = subtotal > 200000 ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;
    
    let orderDetails = 'Chi tiết đơn hàng:\n\n';
    cart.forEach(item => {
        orderDetails += `${item.name} x${item.quantity} = ${formatPrice(item.price * item.quantity)}\n`;
    });
    orderDetails += `\nTạm tính: ${formatPrice(subtotal)}`;
    orderDetails += `\nPhí giao hàng: ${formatPrice(shipping)}`;
    if (discount > 0) {
        orderDetails += `\nGiảm giá: -${formatPrice(discount)}`;
    }
    orderDetails += `\n\nTổng cộng: ${formatPrice(total)}`;
    
    if (confirm(orderDetails + '\n\nXác nhận thanh toán?')) {
        alert('Đặt hàng thành công!\n\nCảm ơn bạn đã mua hàng.\nChúng tôi sẽ liên hệ với bạn sớm.');
        
        // Clear cart
        cart = [];
        saveCart();
        displayCart();
        updateCartSummary();
    }
}

// ========== CLEAR CART ==========
function clearCart() {
    if (confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) {
        cart = [];
        saveCart();
        displayCart();
        updateCartSummary();
        showNotification('Đã xóa toàn bộ giỏ hàng!');
    }
}

// ========== FORMAT PRICE ==========
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

// ========== SHOW NOTIFICATION ==========
function showNotification(message) {
    // Check if function already exists from main.js
    if (typeof window.showNotification !== 'function') {
        const notification = $(`
            <div class="notification">
                <i class="fas fa-check-circle"></i>
                ${message}
            </div>
        `);
        
        if (!$('#notification-style').length) {
            $('head').append(`
                <style id="notification-style">
                    .notification {
                        position: fixed;
                        top: 100px;
                        right: 20px;
                        background: var(--brown-primary);
                        color: white;
                        padding: 1rem 2rem;
                        border-radius: 10px;
                        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                        z-index: 9999;
                        animation: slideInRight 0.5s ease;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }
                    @keyframes slideInRight {
                        from {
                            transform: translateX(400px);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(0);
                            opacity: 1;
                        }
                    }
                </style>
            `);
        }
        
        $('body').append(notification);
        
        setTimeout(() => {
            notification.fadeOut(400, function() {
                $(this).remove();
            });
        }, 3000);
    }
}
