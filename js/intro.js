// User-Friendly Splash Screen

document.addEventListener('DOMContentLoaded', function() {
    let autoNavigateTimer;
    let hasNavigated = false;

    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    const setCursorPosition = (x, y) => {
        if (!cursor || !cursorFollower) return;
        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;

        // smooth follower
        setTimeout(() => {
            cursorFollower.style.left = `${x}px`;
            cursorFollower.style.top = `${y}px`;
        }, 50);
    };

    document.addEventListener('mousemove', (e) => {
        setCursorPosition(e.clientX, e.clientY);
    });

    document.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        setCursorPosition(touch.clientX, touch.clientY);
    }, { passive: true });

    const navigateToHome = () => {
        if (hasNavigated) return;
        hasNavigated = true;
        clearTimeout(autoNavigateTimer);

        const logo = document.querySelector('.introText');
        const continuePrompt = document.querySelector('.continue-prompt');

        if (logo) {
            logo.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            logo.style.transform = 'translateY(-20px) scale(1.05)';
            logo.style.opacity = '0.6';
        }

        if (continuePrompt) {
            continuePrompt.style.transition = 'all 0.4s ease-out';
            continuePrompt.style.opacity = '0';
        }

        setTimeout(() => {
            window.location.href = 'home.html';
        }, 500);
    };

    document.addEventListener('click', (e) => {
        createClickEffect(e.clientX, e.clientY);
        navigateToHome();
    });

    document.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        createClickEffect(touch.clientX, touch.clientY);
        navigateToHome();
    });

    document.addEventListener('keydown', (e) => {
        if (['Enter', ' ', 'Escape'].includes(e.key)) {
            e.preventDefault();
            navigateToHome();
        }
    });

    const logo = document.querySelector('.introText');
    if (logo) {
        logo.style.opacity = '0';
        logo.style.transform = 'translateY(30px) scale(0.9)';

        setTimeout(() => {
            logo.style.transition = 'all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            logo.style.opacity = '1';
            logo.style.transform = 'translateY(0) scale(1)';
        }, 200);
    }

    // Auto-navigate after 5 seconds
    autoNavigateTimer = setTimeout(navigateToHome, 5000);

    function createClickEffect(x, y) {
        const effect = document.createElement('div');
        effect.style.position = 'fixed';
        effect.style.left = `${x}px`;
        effect.style.top = `${y}px`;
        effect.style.width = '0px';
        effect.style.height = '0px';
        effect.style.border = '1px solid rgba(255, 107, 0, 0.6)';
        effect.style.borderRadius = '50%';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '9999';
        effect.style.transition = 'all 0.8s ease-out';

        document.body.appendChild(effect);

        setTimeout(() => {
            effect.style.width = '60px';
            effect.style.height = '60px';
            effect.style.opacity = '0';
            effect.style.transform = 'scale(1.5)';
        }, 10);

        setTimeout(() => effect.remove(), 800);
    }
});
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distance = Math.sqrt(
            Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );

        if (distance < 100) {
            const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const pushDistance = (100 - distance) / 10;
            shape.style.transform = `translate(${Math.cos(angle) * pushDistance}px, ${Math.sin(angle) * pushDistance}px) scale(1.1)`;
        } else {
            shape.style.transform = 'scale(1)';
        }

// Keyboard interaction
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        // Skip animation and go to home
        document.body.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => {
            window.location.href="home.html";
        }, 300);
    }
});