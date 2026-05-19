// ========== FORM VALIDATION ==========

// Contact Form Validation
$('#contact-form').on('submit', function(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();
    
    let isValid = true;
    
    // Validate name - không chứa số
    if (name === '') {
        showError('name', 'Vui lòng nhập họ và tên');
        isValid = false;
    } else if (/\d/.test(name)) {
        showError('name', 'Tên không được chứa số');
        isValid = false;
    }
    
    // Validate email
    if (email === '') {
        showError('email', 'Vui lòng nhập email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Email không đúng định dạng');
        isValid = false;
    }
    
    // Validate message - ít nhất 20 ký tự
    if (message === '') {
        showError('message', 'Vui lòng nhập nội dung');
        isValid = false;
    } else if (message.length < 20) {
        showError('message', 'Nội dung phải có ít nhất 20 ký tự');
        isValid = false;
    }
    
    // If all valid, submit form
    if (isValid) {
        // Success message
        alert(`Gửi tin nhắn thành công!\n\nChúng tôi sẽ phản hồi bạn sớm nhất có thể.\n\nCảm ơn ${name} đã liên hệ!`);
        
        // Reset form
        this.reset();
        clearErrors();
    }
});

// Booking Form Validation
$('#booking-form').on('submit', function(e) {
    e.preventDefault();
    
    const name = $('#booking-name').val().trim();
    const phone = $('#booking-phone').val().trim();
    const email = $('#booking-email').val().trim();
    const time = $('#booking-time').val();
    const guests = $('#booking-guests').val();
    
    let isValid = true;
    let errorMessage = '';
    
    // Validate all fields
    if (!name) {
        errorMessage += '- Vui lòng nhập họ và tên\n';
        isValid = false;
    } else if (/\d/.test(name)) {
        errorMessage += '- Tên không được chứa số\n';
        isValid = false;
    }
    
    if (!phone) {
        errorMessage += '- Vui lòng nhập số điện thoại\n';
        isValid = false;
    } else if (!isValidPhone(phone)) {
        errorMessage += '- Số điện thoại không hợp lệ\n';
        isValid = false;
    }
    
    if (!email) {
        errorMessage += '- Vui lòng nhập email\n';
        isValid = false;
    } else if (!isValidEmail(email)) {
        errorMessage += '- Email không đúng định dạng\n';
        isValid = false;
    }
    
    if (!time) {
        errorMessage += '- Vui lòng chọn thời gian\n';
        isValid = false;
    }
    
    if (!guests) {
        errorMessage += '- Vui lòng chọn số người\n';
        isValid = false;
    }
    
    if (!isValid) {
        alert('Vui lòng kiểm tra lại:\n\n' + errorMessage);
        return;
    }
    
    // Success
    alert(`Đặt bàn thành công!\n\nTên: ${name}\nSố người: ${guests}\nThời gian: ${new Date(time).toLocaleString('vi-VN')}`);
    
    $('#bookingModal').modal('hide');
    this.reset();
});

// Order Form Validation
$('#order-form').on('submit', function(e) {
    e.preventDefault();
    
    const name = $('#order-name').val().trim();
    const phone = $('#order-phone').val().trim();
    const email = $('#order-email').val().trim();
    
    let isValid = true;
    let errorMessage = '';
    
    // Validate fields
    if (!name) {
        errorMessage += '- Vui lòng nhập họ và tên\n';
        isValid = false;
    } else if (/\d/.test(name)) {
        errorMessage += '- Tên không được chứa số\n';
        isValid = false;
    }
    
    if (!phone) {
        errorMessage += '- Vui lòng nhập số điện thoại\n';
        isValid = false;
    } else if (!isValidPhone(phone)) {
        errorMessage += '- Số điện thoại không hợp lệ\n';
        isValid = false;
    }
    
    if (!email) {
        errorMessage += '- Vui lòng nhập email\n';
        isValid = false;
    } else if (!isValidEmail(email)) {
        errorMessage += '- Email không đúng định dạng\n';
        isValid = false;
    }
    
    // Check if at least one item is selected
    const checkedItems = $('.form-check-input:checked').length;
    if (checkedItems === 0) {
        errorMessage += '- Vui lòng chọn ít nhất một món\n';
        $('#order-items-error').show().text('Vui lòng chọn ít nhất một món');
        isValid = false;
    } else {
        $('#order-items-error').hide();
    }
    
    if (!isValid) {
        alert('Vui lòng kiểm tra lại:\n\n' + errorMessage);
        return;
    }
    
    // Get selected items
    const selectedItems = [];
    $('.form-check-input:checked').each(function() {
        selectedItems.push($(this).siblings('label').text());
    });
    
    // Success
    alert(`Đặt món thành công!\n\nTên: ${name}\nMón đã chọn: ${selectedItems.join(', ')}`);
    
    $('#orderModal').modal('hide');
    this.reset();
});

// ========== VALIDATION HELPER FUNCTIONS ==========

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Vietnamese phone number format
    const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showError(fieldId, message) {
    $(`#${fieldId}`).addClass('error');
    $(`#${fieldId}-error`).text(message).show();
}

function clearErrors() {
    $('.form-control').removeClass('error');
    $('.error-message').hide().text('');
}

// Real-time validation on input
$('#name, #email, #message').on('input', function() {
    const fieldId = $(this).attr('id');
    $(`#${fieldId}`).removeClass('error');
    $(`#${fieldId}-error`).hide();
});

// Add visual feedback on focus
$('.form-control').on('focus', function() {
    $(this).parent().addClass('focused');
});

$('.form-control').on('blur', function() {
    $(this).parent().removeClass('focused');
});
