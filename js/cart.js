let cart = JSON.parse(localStorage.getItem("cart")) || [];
let itemAnimations = new Map();

// Enhanced cart item structure with quantity and more details
function addCart(name, price) {
    // Check if item already exists
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            name,
            price,
            quantity: 1,
            id: Date.now() + Math.random(),
            addedAt: new Date().toISOString()
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Show success animation
    showNotification(`${name} added to cart!`, 'success');

    // Reload cart if on cart page
    if (document.getElementById("cartItems")) {
        loadCart();
    }

    // Update cart count in navbar (if exists)
    updateCartCount();
}

function loadCart() {
    const cartDiv = document.getElementById("cartItems");
    const emptyCartDiv = document.getElementById("emptyCart");
    const cartSummary = document.getElementById("cartSummary");
    const itemCount = document.getElementById("itemCount");

    if (!cartDiv) return;

    // Clear existing content
    cartDiv.innerHTML = '';

    if (cart.length === 0) {
        emptyCartDiv.style.display = 'block';
        cartSummary.style.display = 'none';
        itemCount.textContent = '(0 items)';
        return;
    }

    emptyCartDiv.style.display = 'none';
    cartSummary.style.display = 'block';

    // Update item count
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    itemCount.textContent = `(${totalItems} ${totalItems === 1 ? 'item' : 'items'})`;

    // Create cart items with animations
    cart.forEach((item, index) => {
        const itemDiv = createCartItem(item, index);
        cartDiv.appendChild(itemDiv);

        // Stagger animation
        setTimeout(() => {
            itemDiv.style.animation = 'slideInFromLeft 0.5s ease-out forwards';
            itemDiv.style.opacity = '1';
        }, index * 100);
    });

    updateTotals();
}

function createCartItem(item, index) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.setAttribute('data-id', item.id);
    itemDiv.style.opacity = '0';

    // Get item icon based on name
    const itemIcon = getItemIcon(item.name);

    itemDiv.innerHTML = `
        <div class="item-image">
            <span class="item-icon">${itemIcon}</span>
        </div>

        <div class="item-details">
            <h4 class="item-name">${item.name}</h4>
            <p class="item-price">₹${item.price}<span class="price-unit">/month</span></p>
            <div class="item-meta">
                <span class="item-date">Added ${formatDate(item.addedAt)}</span>
            </div>
        </div>

        <div class="quantity-controls">
            <button class="quantity-btn minus-btn" onclick="changeQuantity('${item.id}', -1)">
                <span class="btn-icon">−</span>
            </button>
            <span class="quantity-display">${item.quantity || 1}</span>
            <button class="quantity-btn plus-btn" onclick="changeQuantity('${item.id}', 1)">
                <span class="btn-icon">+</span>
            </button>
        </div>

        <div class="item-total">
            ₹${((item.price || 0) * (item.quantity || 1)).toLocaleString()}
        </div>

        <button class="remove-item" onclick="removeItem('${item.id}')" title="Remove item">
            <span class="remove-icon">🗑️</span>
        </button>
    `;

    return itemDiv;
}

function changeQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;

    const item = cart[itemIndex];
    const newQuantity = (item.quantity || 1) + change;

    if (newQuantity <= 0) {
        removeItem(itemId);
        return;
    }

    if (newQuantity > 10) {
        showNotification('Maximum quantity is 10', 'warning');
        return;
    }

    item.quantity = newQuantity;
    localStorage.setItem("cart", JSON.stringify(cart));

    // Animate quantity change
    const itemElement = document.querySelector(`[data-id="${itemId}"]`);
    if (itemElement) {
        const quantityDisplay = itemElement.querySelector('.quantity-display');
        const itemTotal = itemElement.querySelector('.item-total');

        // Animate quantity change
        quantityDisplay.style.transform = 'scale(1.2)';
        quantityDisplay.style.color = '#ff6b00';
        setTimeout(() => {
            quantityDisplay.style.transform = 'scale(1)';
            quantityDisplay.style.color = '';
        }, 200);

        // Update quantity display
        quantityDisplay.textContent = newQuantity;
        itemTotal.textContent = `₹${(item.price * newQuantity).toLocaleString()}`;
    }

    updateTotals();
    updateCartCount();
}

function removeItem(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;

    const itemElement = document.querySelector(`[data-id="${itemId}"]`);
    const itemName = cart[itemIndex].name;

    if (itemElement) {
        // Animate removal
        itemElement.style.animation = 'slideOutToRight 0.3s ease-in forwards';
        setTimeout(() => {
            cart.splice(itemIndex, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
            updateCartCount();
            showNotification(`${itemName} removed from cart`, 'info');
        }, 250);
    } else {
        cart.splice(itemIndex, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const deposit = Math.round(subtotal * 0.5); // 50% security deposit
    const monthlyTotal = subtotal;
    const total = subtotal + deposit;

    // Animate number changes
    animateNumberChange('subtotal', subtotal);
    animateNumberChange('deposit', deposit);
    animateNumberChange('monthlyTotal', monthlyTotal);
    animateNumberChange('totalPrice', total);

    // Update checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        if (cart.length > 0) {
            checkoutBtn.classList.add('active');
            checkoutBtn.innerHTML = `
                <span class="btn-icon">🔒</span>
                Proceed to Checkout
                <span class="btn-arrow">→</span>
            `;
        } else {
            checkoutBtn.classList.remove('active');
        }
    }
}

function animateNumberChange(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const currentValue = parseFloat(element.textContent.replace('₹', '').replace(',', '')) || 0;

    if (currentValue === newValue) return;

    // Simple animation by changing the value
    element.style.transform = 'scale(1.05)';
    element.style.color = '#ff6b00';

    setTimeout(() => {
        element.textContent = `₹${newValue.toLocaleString()}`;
        element.style.transform = 'scale(1)';
        element.style.color = '';
    }, 150);
}

function getItemIcon(itemName) {
    const icons = {
        'Wooden Bed': '🛏️',
        'Comfort Sofa': '🛋️',
        'Study Table': '🪑',
        'Refrigerator': '🧊',
        'Air Conditioner': '❄️',
        'Dining Table': '🍽️',
        'Wardrobe': '🚪',
        'Office Table': '💼'
    };

    // Find closest match
    for (const [key, icon] of Object.entries(icons)) {
        if (itemName.toLowerCase().includes(key.toLowerCase().split(' ')[0])) {
            return icon;
        }
    }

    return '📦';
}

function formatDate(dateString) {
    if (!dateString) return 'Recently';

    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">
            ${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : type === 'error' ? '❌' : 'ℹ️'}
        </span>
        <span class="notification-text">${message}</span>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.animation = 'slideInFromTop 0.3s ease-out forwards';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutToTop 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function updateCartCount() {
    // Update cart count in navbar if it exists
    const cartLinks = document.querySelectorAll('a[href="cart.html"]');
    const navCartCount = document.getElementById('navCartCount');
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    cartLinks.forEach(link => {
        if (count > 0) {
            link.innerHTML = `Cart <span class="cart-count">${count}</span>`;
        } else {
            link.textContent = 'Cart';
        }
    });

    // Also update navCartCount if it exists
    if (navCartCount) {
        if (count > 0) {
            navCartCount.textContent = count;
            navCartCount.style.display = 'inline';
        } else {
            navCartCount.style.display = 'none';
        }
    }
}

function closeModal() {
    const modal = document.getElementById('modalOverlay');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById("cartItems")) {
        loadCart();
    }
    updateCartCount();
});