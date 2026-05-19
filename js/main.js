// ========== INITIALIZATION ==========
$(document).ready(function() {
    // Initialize AOS Animation
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize all functions
    initSmoothScrolling();
    initNavbarScroll();
    initBackToTop();
    initCategoryFilter();
    initSearch();
    initTypingEffect();
    updateCartCount();
});

// ========== SMOOTH SCROLLING ==========
function initSmoothScrolling() {
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        const target = $(this.getAttribute('href'));
        
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000, 'swing');
        }
    });
}

// ========== NAVBAR SCROLL EFFECTS ==========
function initNavbarScroll() {
    $(window).on('scroll', function() {
        const scroll = $(window).scrollTop();
        
        // Add shadow to navbar
        if (scroll >= 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const scrollPos = $(window).scrollTop() + 100;
    
    $('section[id]').each(function() {
        const section = $(this);
        const sectionTop = section.offset().top;
        const sectionHeight = section.outerHeight();
        const sectionId = section.attr('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            $('.nav-link').removeClass('active');
            $(`.nav-link[href="#${sectionId}"]`).addClass('active');
        }
    });
}

// ========== BACK TO TOP BUTTON ==========
function initBackToTop() {
    const backToTop = $('#back-to-top');
    
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            backToTop.addClass('show');
        } else {
            backToTop.removeClass('show');
        }
    });
    
    backToTop.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 800);
    });
}

// ========== CATEGORY FILTER ==========
function initCategoryFilter() {
    $('#categoryTabs .nav-link').on('click', function() {
        const category = $(this).data('category');
        
        // Update active button
        $('#categoryTabs .nav-link').removeClass('active');
        $(this).addClass('active');
        
        // Filter products
        filterProducts(category);
    });
}

function filterProducts(category) {
    const products = $('.product-item');
    
    if (category === 'all') {
        products.fadeIn(400);
    } else {
        products.each(function() {
            const productCategory = $(this).data('category');
            
            if (productCategory === category) {
                $(this).fadeIn(400);
            } else {
                $(this).fadeOut(400);
            }
        });
    }
}

// ========== SEARCH FUNCTIONALITY ==========
function initSearch() {
    $('#search-btn').on('click', performSearch);
    
    $('#search-input').on('keypress', function(e) {
        if (e.which === 13) {
            performSearch();
        }
    });
}

function performSearch() {
    const searchTerm = $('#search-input').val().toLowerCase().trim();
    
    if (searchTerm === '') {
        alert('Vui lòng nhập từ khóa tìm kiếm');
        return;
    }
    
    let found = false;
    
    $('.product-item').each(function() {
        const productName = $(this).find('.product-name').text().toLowerCase();
        const productDescription = $(this).find('.product-description').text().toLowerCase();
        
        if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
            $(this).show().addClass('highlight');
            found = true;
            
            setTimeout(() => {
                $(this).removeClass('highlight');
            }, 2000);
        } else {
            $(this).hide();
        }
    });
    
    if (!found) {
        alert('Không tìm thấy sản phẩm nào phù hợp');
        $('.product-item').show();
    } else {
        // Scroll to products section
        $('html, body').animate({
            scrollTop: $('#products').offset().top - 100
        }, 800);
    }
}

// ========== TYPING EFFECT ==========
function initTypingEffect() {
    const text = $('.hero-title').text();
    $('.hero-title').text('');
    
    let index = 0;
    const typingSpeed = 100;
    
    function type() {
        if (index < text.length) {
            $('.hero-title').text($('.hero-title').text() + text.charAt(index));
            index++;
            setTimeout(type, typingSpeed);
        }
    }
    
    setTimeout(type, 500);
}

// ========== PRODUCT FUNCTIONS ==========
function viewProduct(productId) {
    // Redirect to product detail page with product ID
    window.location.href = `product-detail.html?id=${productId}`;
}

// Add to cart function (defined in cart.js but called from here)
function addToCart(id, name, price) {
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.id === id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showNotification('Đã thêm vào giỏ hàng!');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cart-count').text(totalItems);
}

// ========== NOTIFICATION ==========
function showNotification(message) {
    // Create notification element
    const notification = $(`
        <div class="notification">
            <i class="fas fa-check-circle"></i>
            ${message}
        </div>
    `);
    
    // Add CSS for notification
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
                .notification i {
                    font-size: 1.5rem;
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
    
    // Add to body
    $('body').append(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.fadeOut(400, function() {
            $(this).remove();
        });
    }, 3000);
}

// ========== MODAL FORM HANDLERS ==========
$('#booking-form').on('submit', function(e) {
    e.preventDefault();
    
    const name = $('#booking-name').val();
    const phone = $('#booking-phone').val();
    const email = $('#booking-email').val();
    const time = $('#booking-time').val();
    const guests = $('#booking-guests').val();
    const note = $('#booking-note').val();
    
    // Basic validation
    if (!name || !phone || !email || !time || !guests) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }
    
    // Success message
    alert(`Đặt bàn thành công!\n\nTên: ${name}\nSố người: ${guests}\nThời gian: ${new Date(time).toLocaleString('vi-VN')}`);
    
    // Close modal and reset form
    $('#bookingModal').modal('hide');
    this.reset();
});

$('#order-form').on('submit', function(e) {
    e.preventDefault();
    
    const name = $('#order-name').val();
    const phone = $('#order-phone').val();
    const email = $('#order-email').val();
    const note = $('#order-note').val();
    
    // Check if at least one item is selected
    const selectedItems = [];
    $('.form-check-input:checked').each(function() {
        selectedItems.push($(this).siblings('label').text());
    });
    
    if (selectedItems.length === 0) {
        $('#order-items-error').text('Vui lòng chọn ít nhất một món!').show();
        return;
    } else {
        $('#order-items-error').hide();
    }
    
    // Success message
    alert(`Đặt món thành công!\n\nTên: ${name}\nMón đã chọn: ${selectedItems.join(', ')}`);
    
    // Close modal and reset form
    $('#orderModal').modal('hide');
    this.reset();
});

// ========== PAGE LOAD ANIMATION ==========
$(window).on('load', function() {
    $('.loading').fadeOut(500);
});
