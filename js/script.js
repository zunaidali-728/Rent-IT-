let otp;

// Logo Interactive Effects
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');

    if (logo) {
        // Mouse tracking for 3D effect
        logo.addEventListener('mousemove', function(e) {
            const rect = logo.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -10;
            const rotateY = (x - centerX) / centerX * 10;

            logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        logo.addEventListener('mouseleave', function() {
            logo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });

        // Click effect
        logo.addEventListener('click', function() {
            logo.style.animation = 'none';
            setTimeout(() => {
                logo.style.animation = 'logoEntrance 2.5s cubic-bezier(0.68, -0.55, 0.265, 1.55), logoHover 0.6s ease-in-out';
            }, 10);

            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.border = '2px solid rgba(255, 107, 0, 0.6)';
            ripple.style.borderRadius = '50%';
            ripple.style.width = '0px';
            ripple.style.height = '0px';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.transition = 'all 0.6s ease-out';
            ripple.style.pointerEvents = 'none';

            logo.appendChild(ripple);

            setTimeout(() => {
                ripple.style.width = '200px';
                ripple.style.height = '200px';
                ripple.style.opacity = '0';
            }, 10);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
});

function sendOTP(){
    let mobile = document.getElementById("mobile").value;
    if(!mobile || mobile.length < 10) {
        alert("Please enter a valid mobile number");
        return;
    }

    otp = Math.floor(1000 + Math.random()*9000);

    alert("Your OTP is: " + otp);

    document.getElementById("otpBox").style.display="block";

}

function verifyOTP(){
    let userOtp = document.getElementById("otpInput").value;

    if(userOtp == otp){

    alert("Login Successful");

    window.location.href="intro.html";

    }

    else{

    alert("Wrong OTP");

    }

}

// Smooth scroll function
function smoothScroll(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
}

// Quick view function
function quickView(productName) {
    alert(`Quick view for ${productName} - Feature coming soon!`);
}

// Products page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.productCard');
    const sortSelect = document.getElementById('sortSelect');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Filter products with animation
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out forwards';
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
            updateProductStats();
        });
    });

    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            const productGrid = document.getElementById('productList');
            const cards = Array.from(productCards);

            cards.sort((a, b) => {
                const aValue = parseFloat(a.getAttribute('data-price'));
                const bValue = parseFloat(b.getAttribute('data-price'));
                const aRating = parseFloat(a.getAttribute('data-rating'));
                const bRating = parseFloat(b.getAttribute('data-rating'));
                const aName = a.querySelector('h3').textContent.toLowerCase();
                const bName = b.querySelector('h3').textContent.toLowerCase();

                switch(sortValue) {
                    case 'price-low':
                        return aValue - bValue;
                    case 'price-high':
                        return bValue - aValue;
                    case 'rating':
                        return bRating - aRating;
                    case 'name':
                    default:
                        return aName.localeCompare(bName);
                }
            });

            // Reorder cards in DOM with animation
            cards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.05}s`;
                productGrid.appendChild(card);
            });
        });
    }

    // Enhanced product card interactions
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.8s ease-out forwards';
        card.style.opacity = '0';

        // Hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            this.style.zIndex = '1';
        });

        // Button hover effects
        const buttons = card.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });

            button.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });

            button.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        });
    });

    // Initialize stats
    updateProductStats();
});

// Update product statistics
function updateProductStats() {
    const visibleCards = document.querySelectorAll('.productCard[style*="display: block"], .productCard:not([style*="display: none"])');
    const totalProducts = document.querySelectorAll('.productCard').length;
    const filteredCount = visibleCards.length;

    // Calculate average rating
    let totalRating = 0;
    visibleCards.forEach(card => {
        const rating = parseFloat(card.getAttribute('data-rating'));
        totalRating += rating;
    });
    const avgRating = filteredCount > 0 ? (totalRating / filteredCount).toFixed(1) : 0;

    // Update stats display
    const totalProductsEl = document.getElementById('totalProducts');
    const filteredCountEl = document.getElementById('filteredCount');
    const avgRatingEl = document.getElementById('avgRating');

    if (totalProductsEl) totalProductsEl.textContent = totalProducts;
    if (filteredCountEl) filteredCountEl.textContent = filteredCount;
    if (avgRatingEl) avgRatingEl.textContent = avgRating;
}

// Enhanced quick view function
function quickView(productName) {
    // Create modal for quick view
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="closeQuickView()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Quick View: ${productName}</h3>
                <button class="modal-close" onclick="closeQuickView()">×</button>
            </div>
            <div class="modal-body">
                <div class="quick-view-content">
                    <div class="quick-view-image">
                        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7" alt="${productName}">
                    </div>
                    <div class="quick-view-details">
                        <h4>${productName}</h4>
                        <p class="quick-view-description">High-quality ${productName.toLowerCase()} perfect for your home. Premium materials and modern design.</p>
                        <div class="quick-view-features">
                            <div class="feature-item">✓ Premium Quality</div>
                            <div class="feature-item">✓ Free Delivery</div>
                            <div class="feature-item">✓ 1 Year Warranty</div>
                            <div class="feature-item">✓ Easy Installation</div>
                        </div>
                        <button onclick="addCart('${productName}', 399)" class="add-to-cart-btn">
                            <span class="btn-icon">🛒</span>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Animate modal in
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

// Close quick view modal
function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }
}

// Wishlist functionality
function toggleWishlist(productName) {
    const button = event.target.closest('.wishlist-btn');
    const icon = button.querySelector('.btn-icon');

    if (icon.textContent === '❤️') {
        icon.textContent = '🤍';
        icon.style.color = '#666';
        showNotification(`${productName} removed from wishlist`, 'info');
    } else {
        icon.textContent = '❤️';
        icon.style.color = '#ff6b00';
        showNotification(`${productName} added to wishlist`, 'success');
    }

    // Animate button
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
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
            
            // Reorder cards in DOM
            cards.forEach(card => {
                productGrid.appendChild(card);
            });
;
    
;
document.addEventListener('DOMContentLoaded', function() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            
            cards.forEach(card => {
                const itemName = card.getAttribute('data-name').toLowerCase();
                if (itemName.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Add staggered animation to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.8s ease-out forwards';
        card.style.opacity = '0';
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.animationPlayState = 'paused';
        observer.observe(card);
    });
});
