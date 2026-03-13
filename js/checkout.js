// Checkout Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
    setupPaymentMethods();
    updateTotals();
});

function loadCheckoutItems() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItemsDiv = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="empty-cart">Your cart is empty. Add some items to proceed with checkout.</div>';
        return;
    }

    cartItemsDiv.innerHTML = '';

    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="item-image">${getItemIcon(item.name)}</div>
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>Monthly rental</p>
            </div>
            <div class="item-price">₹${item.price}</div>
            <button class="remove-item" onclick="removeItem(${index})" title="Remove item">×</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });

    updateTotals();
}

function getItemIcon(itemName) {
    const icons = {
        'Wooden Bed': '🛏️',
        'Comfort Sofa': '🛋️',
        'Study Table': '🪑',
        'Refrigerator': '🧊'
    };
    return icons[itemName] || '📦';
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCheckoutItems();
    updateTotals();

    // Animate removal
    const items = document.querySelectorAll('.cart-item');
    if (items.length > 0) {
        items[items.length - 1].style.animation = 'fadeInUp 0.5s ease-out';
    }
}

function updateTotals() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const deposit = Math.round(subtotal * 0.5); // 50% security deposit
    const total = subtotal + deposit;

    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("deposit").textContent = `₹${deposit}`;
    document.getElementById("checkoutTotal").textContent = `₹${total}`;

    // Update pay button
    const payBtn = document.getElementById("payNowBtn");
    if (cart.length > 0) {
        payBtn.classList.add('enabled');
        payBtn.disabled = false;
        payBtn.innerHTML = `
            <span class="btn-text">Pay ₹${total}</span>
            <span class="btn-icon">🔒</span>
        `;
    } else {
        payBtn.classList.remove('enabled');
        payBtn.disabled = true;
        payBtn.innerHTML = `
            <span class="btn-text">Complete Payment</span>
            <span class="btn-icon">🔒</span>
        `;
    }
}

function setupPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    let selectedMethod = null;

    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            // Remove selected class from all methods
            paymentMethods.forEach(m => m.classList.remove('selected'));

            // Add selected class to clicked method
            this.classList.add('selected');
            selectedMethod = this.dataset.method;

            // Enable pay button if cart has items
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            if (cart.length > 0) {
                document.getElementById("payNowBtn").classList.add('enabled');
                document.getElementById("payNowBtn").disabled = false;
            }
        });
    });

    // Pay button click handler
    document.getElementById("payNowBtn").addEventListener('click', function() {
        if (!selectedMethod) {
            alert('Please select a payment method');
            return;
        }

        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        // Simulate payment processing
        this.innerHTML = `
            <span class="btn-text">Processing...</span>
            <span class="btn-icon">⏳</span>
        `;
        this.disabled = true;

        setTimeout(() => {
            alert(`Payment successful via ${selectedMethod.toUpperCase()}! Your order has been placed.`);
            localStorage.removeItem("cart");
            window.location.href = "home.html";
        }, 2000);
    });
}

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to payment methods
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });

        method.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Animate cart items on load
    setTimeout(() => {
        const cartItems = document.querySelectorAll('.cart-item');
        cartItems.forEach((item, index) => {
            item.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s both`;
        });
    }, 100);
});