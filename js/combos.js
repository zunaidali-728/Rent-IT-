// Combo page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Combo filter buttons
    const comboFilterButtons = document.querySelectorAll('.combo-filter-btn');
    const comboCards = document.querySelectorAll('.comboCard');

    comboFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Remove active class from all buttons
            comboFilterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Filter combos with animation
            comboCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 100);
                } else {
                    card.style.animation = 'fadeOut 0.3s ease-out forwards';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });

            // Update stats
            updateComboStats();
        });
    });

    // Add hover animations to combo cards
    comboCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.8s ease-out forwards';
        card.style.opacity = '0';

        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });

    // Animate combo visual elements on hover
    const comboVisuals = document.querySelectorAll('.combo-visual');
    comboVisuals.forEach(visual => {
        visual.addEventListener('mouseenter', function() {
            const items = this.querySelectorAll('.combo-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = 'scale(1.1)';
                    item.style.transition = 'transform 0.3s ease';
                }, index * 100);
            });
        });

        visual.addEventListener('mouseleave', function() {
            const items = this.querySelectorAll('.combo-item');
            items.forEach(item => {
                item.style.transform = 'scale(1)';
            });
        });
    });

    // Initialize stats
    updateComboStats();
});

// Add combo to cart function
function addComboToCart(comboName, price) {
    // Add combo as a single item to cart
    addCart(`${comboName} (Combo)`, price);

    // Show combo-specific success message
    showComboNotification(comboName);

    // Animate the button
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// Show combo-specific notification
function showComboNotification(comboName) {
    const notification = document.createElement('div');
    notification.className = 'notification notification-success combo-notification';
    notification.innerHTML = `
        <span class="notification-icon">🎉</span>
        <div class="notification-content">
            <div class="notification-title">Combo Added!</div>
            <div class="notification-text">${comboName} added to your cart with special pricing!</div>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.animation = 'slideInFromTop 0.3s ease-out, bounceIn 0.5s ease-out 0.2s';
    }, 10);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutToTop 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Update combo statistics
function updateComboStats() {
    const visibleCombos = document.querySelectorAll('.comboCard[style*="display: block"], .comboCard:not([style*="display: none"])');
    const comboCount = visibleCombos.length;

    // Calculate average savings
    let totalSavings = 0;
    visibleCombos.forEach(combo => {
        const savingsText = combo.querySelector('.combo-savings');
        if (savingsText) {
            const savings = parseInt(savingsText.textContent.replace('Save ₹', '').replace(',', ''));
            totalSavings += savings;
        }
    });

    const avgSavings = comboCount > 0 ? Math.round(totalSavings / comboCount) : 0;

    // Update stats display
    const statElements = document.querySelectorAll('.combo-stats .stat-number');
    if (statElements.length >= 2) {
        statElements[0].textContent = comboCount;
        statElements[1].textContent = `₹${avgSavings}`;
    }
}

// Combo card click animations
function animateComboCard(card) {
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.className = 'combo-ripple';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    card.appendChild(ripple);

    setTimeout(() => {
        ripple.style.transform = 'scale(10)';
        ripple.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

// Enhanced combo visual interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.combo-visual')) {
        const visual = e.target.closest('.combo-visual');
        animateComboCard(visual.closest('.comboCard'));
    }
});