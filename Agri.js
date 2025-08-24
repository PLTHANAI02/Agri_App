// Modal Management
class ModalManager {
    constructor() {
        this.inquiryModal = document.getElementById('inquiryModal');
        this.successModal = document.getElementById('successModal');
        this.currentProduct = '';
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close modal when clicking outside
        this.inquiryModal.addEventListener('click', (e) => {
            if (e.target === this.inquiryModal) {
                this.closeModal();
            }
        });

        this.successModal.addEventListener('click', (e) => {
            if (e.target === this.successModal) {
                this.closeSuccessModal();
            }
        });

        // Handle form submission
        const form = document.getElementById('inquiryForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }

    openModal(productName) {
        this.currentProduct = productName;
        document.getElementById('productName').textContent = productName;
        this.inquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Re-initialize icons after modal opens
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }

    closeModal() {
        this.inquiryModal.classList.remove('active');
        document.body.style.overflow = '';
        this.resetForm();
    }

    showSuccessModal() {
        this.successModal.classList.add('active');
        
        // Re-initialize icons
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
        
        // Auto close after 3 seconds
        setTimeout(() => {
            this.closeSuccessModal();
        }, 3000);
    }

    closeSuccessModal() {
        this.successModal.classList.remove('active');
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(data)) {
            return;
        }

        // Log the submission (in real app, this would be sent to server)
        console.log('Form submitted:', { ...data, product: this.currentProduct });

        // Show success states
        this.showToast();
        this.closeModal();
        this.showSuccessModal();
    }

    validateForm(data) {
        let isValid = true;
        const errors = {};

        // Validate first name
        if (!data.firstName || data.firstName.length < 2) {
            errors.firstName = 'First name must be at least 2 characters';
            isValid = false;
        }

        // Validate last name
        if (!data.lastName || data.lastName.length < 2) {
            errors.lastName = 'Last name must be at least 2 characters';
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            errors.email = 'Please enter a valid email address';
            isValid = false;
        }

        // Validate mobile
        if (!data.mobile || data.mobile.length < 10) {
            errors.mobile = 'Mobile number must be at least 10 digits';
            isValid = false;
        }

        this.displayErrors(errors);
        return isValid;
    }

    displayErrors(errors) {
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.classList.remove('show');
        });
        document.querySelectorAll('.form-group input').forEach(input => {
            input.classList.remove('error');
        });

        // Display new errors
        Object.keys(errors).forEach(field => {
            const input = document.querySelector(`input[name="${field}"]`);
            const errorMsg = input.parentElement.querySelector('.error-message');
            
            if (input && errorMsg) {
                input.classList.add('error');
                errorMsg.textContent = errors[field];
                errorMsg.classList.add('show');
            }
        });
    }

    resetForm() {
        const form = document.getElementById('inquiryForm');
        form.reset();
        
        // Clear errors
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.classList.remove('show');
        });
        document.querySelectorAll('.form-group input').forEach(input => {
            input.classList.remove('error');
        });
    }

    showToast() {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
}

// Utility Functions
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function openModal(productName) {
    window.modalManager.openModal(productName);
}

function closeModal() {
    window.modalManager.closeModal();
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme manager
    window.themeManager = new ThemeManager();
    
    // Initialize modal manager
    window.modalManager = new ModalManager();
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    console.log('ExampleAgri application initialized');
});

// Handle page visibility changes to re-initialize icons
document.addEventListener('visibilitychange', function() {
    if (!document.hidden && typeof lucide !== 'undefined') {
        setTimeout(() => {
            lucide.createIcons();
        }, 100);
    }
});

// Export for global access
window.scrollToProducts = scrollToProducts;
window.openModal = openModal;
window.closeModal = closeModal;// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('agriculture-theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupThemeToggle();
        this.initializeLucideIcons();
    }

    applyTheme(theme) {
        const root = document.documentElement;
        root.classList.remove('light', 'dark', 'neon-blue');
        root.classList.add(theme);
        
        // Update radio button
        const radio = document.querySelector(`input[name="theme"][value="${theme}"]`);
        if (radio) radio.checked = true;
        
        localStorage.setItem('agriculture-theme', theme);
        this.currentTheme = theme;
    }

    setupThemeToggle() {
        const themeRadios = document.querySelectorAll('input[name="theme"]');
        themeRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.applyTheme(e.target.value);
                }
            });
        });
    }

    initializeLucideIcons() {
        // Initialize Lucide icons after DOM is ready
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }
}

// Modal Management
class ModalManager {
    constructor() {
        this.inquiryModal = document.getElementById('inquiryModal');
        this.successModal = document.getElementById('successModal');
        this.currentProduct = '';
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close modal when clicking outside
        this.inquiryModal.addEventListener('click', (e) => {
            if (e.target === this.inquiryModal) {
                this.closeModal();
            }
        });

        this.successModal.addEventListener('click', (e) => {
            if (e.target === this.successModal) {
                this.closeSuccessModal();
            }
        });

        // Handle form submission
        const form = document.getElementById('inquiryForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }

    openModal(productName) {
        this.currentProduct = productName;
        document.getElementById('productName').textContent = productName;
        this.inquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Re-initialize icons after modal opens
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }

    closeModal() {
        this.inquiryModal.classList.remove('active');
        document.body.style.overflow = '';
        this.resetForm();
    }

    showSuccessModal() {
        this.successModal.classList.add('active');
        
        // Re-initialize icons
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
        
        // Auto close after 3 seconds
        setTimeout(() => {
            this.closeSuccessModal();
        }, 3000);
    }

    closeSuccessModal() {
        this.successModal.classList.remove('active');
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(data)) {
            return;
        }

        // Log the submission (in real app, this would be sent to server)
        console.log('Form submitted:', { ...data, product: this.currentProduct });

        // Show success states
        this.showToast();
        this.closeModal();
        this.showSuccessModal();
    }

    validateForm(data) {
        let isValid = true;
        const errors = {};

        // Validate first name
        if (!data.firstName || data.firstName.length < 2) {
            errors.firstName = 'First name must be at least 2 characters';
            isValid = false;
        }

        // Validate last name
        if (!data.lastName || data.lastName.length < 2) {
            errors.lastName = 'Last name must be at least 2 characters';
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            errors.email = 'Please enter a valid email address';
            isValid = false;
        }

        // Validate mobile
        if (!data.mobile || data.mobile.length < 10) {
            errors.mobile = 'Mobile number must be at least 10 digits';
            isValid = false;
        }

        this.displayErrors(errors);
        return isValid;
    }

    displayErrors(errors) {
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.classList.remove('show');
        });
        document.querySelectorAll('.form-group input').forEach(input => {
            input.classList.remove('error');
        });

        // Display new errors
        Object.keys(errors).forEach(field => {
            const input = document.querySelector(`input[name="${field}"]`);
            const errorMsg = input.parentElement.querySelector('.error-message');
            
            if (input && errorMsg) {
                input.classList.add('error');
                errorMsg.textContent = errors[field];
                errorMsg.classList.add('show');
            }
        });
    }

    resetForm() {
        const form = document.getElementById('inquiryForm');
        form.reset();
        
        // Clear errors
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.classList.remove('show');
        });
        document.querySelectorAll('.form-group input').forEach(input => {
            input.classList.remove('error');
        });
    }

    showToast() {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
}

// Utility Functions
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function openModal(productName) {
    window.modalManager.openModal(productName);
}

function closeModal() {
    window.modalManager.closeModal();
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme manager
    window.themeManager = new ThemeManager();
    
    // Initialize modal manager
    window.modalManager = new ModalManager();
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    console.log('ExampleAgri application initialized');
});

// Handle page visibility changes to re-initialize icons
document.addEventListener('visibilitychange', function() {
    if (!document.hidden && typeof lucide !== 'undefined') {
        setTimeout(() => {
            lucide.createIcons();
        }, 100);
    }
});

// Export for global access
window.scrollToProducts = scrollToProducts;
window.openModal = openModal;
window.closeModal = closeModal;