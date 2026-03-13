// Profile Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Profile navigation
    const navButtons = document.querySelectorAll('.profile-nav-btn');
    const sections = document.querySelectorAll('.profile-section');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');

            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(sectionId).classList.add('active');
        });
    });

    // Form submissions
    const profileForm = document.querySelector('.profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Profile updated successfully!');
        });
    }

    const addressForm = document.querySelector('.address-form');
    if (addressForm) {
        addressForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Address updated successfully!');
        });
    }

    // Load saved data (simulated)
    loadProfileData();
});

function loadProfileData() {
    // Simulate loading saved data
    const savedAddress = localStorage.getItem('userAddress');
    if (savedAddress) {
        const address = JSON.parse(savedAddress);
        document.getElementById('addressLine1').value = address.line1 || '';
        document.getElementById('addressLine2').value = address.line2 || '';
        document.getElementById('city').value = address.city || '';
        document.getElementById('state').value = address.state || '';
        document.getElementById('pincode').value = address.pincode || '';
    }
}