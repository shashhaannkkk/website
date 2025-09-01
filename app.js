document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu functionality
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // THIS IS YOUR MENU DATA. IN A REAL-WORLD SCENARIO, THIS WOULD BE FETCHED FROM A BACKEND SERVER.
    const menuData = [
        {
            "category": "Pasta 🍝",
            "items": [
                {"name": "White Sauce Pasta", "price": "199 Rs.", "isSpecial": false},
                {"name": "Red Sauce Pasta", "price": "169 Rs.", "isSpecial": false},
                
                {"name": "Skyline Special Pasta", "price": "249 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Pizza 🍕",
            "items": [
                {"name": "Cheese Pizza", "price": "149 Rs.", "isSpecial": false},
                {"name": "Onion Pizza", "price": "139 Rs.", "isSpecial": false},
                {"name": "Tomato Pizza", "price": "169 Rs.", "isSpecial": false},
                {"name": "Capsicum Pizza", "price": "149 Rs.", "isSpecial": false},
                {"name": "Corn Pizza", "price": "159 Rs.", "isSpecial": false},
                {"name": "Paneer Pizza", "price": "199 Rs.", "isSpecial": true},
                {"name": "Mushroom Pizza", "price": "199 Rs.", "isSpecial": true},
                {"name": "Skyline Special Pizza", "price": "249 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Burgers 🍔",
            "items": [
                {"name": "Veg Burger", "price": "79 Rs.", "isSpecial": false},
                {"name": "Veg Cream Burger", "price": "89 Rs.", "isSpecial": false},
                {"name": "Paneer Burger", "price": "99 Rs.", "isSpecial": false},
                {"name": "Skyline Special Burger", "price": "129 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Starters ✨",
            "items": [
                {"name": "Honey Chilli Potato", "price": "159 Rs.", "isSpecial": false},
                {"name": "Chili Potato", "price": "159 Rs.", "isSpecial": false},
                {"name": "Dry Chili Potato", "price": "159 Rs.", "isSpecial": false},
                {"name": "Cheesy Fries", "price": "179 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Quick Bites 🍴",
            "items": [
                {"name": "Veg Maggi", "price": "79 Rs.", "isSpecial": false},
                {"name": "Butter Plain Maggi", "price": "89 Rs.", "isSpecial": false},
                {"name": "Paneer Maggi", "price": "99 Rs.", "isSpecial": false},
                {"name": "Cheese Maggi", "price": "139 Rs.", "isSpecial": false},
                {"name": "French Fries", "price": "69 Rs.", "isSpecial": false}
            ]
        },
        {
            "category": "Sandwiches 🥪",
            "items": [
                {"name": "Veg Sandwich", "price": "99 Rs.", "isSpecial": false},
                {"name": "Veg Grilled Sandwich", "price": "139 Rs.", "isSpecial": false},
                {"name": "Triple Sandwich", "price": "149 Rs.", "isSpecial": false},
                {"name": "Cheese Sandwich", "price": "179 Rs.", "isSpecial": false},
                {"name": "Skyline Club Sandwich", "price": "199 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Noodles 🍜",
            "items": [
                {"name": "Veg Noodles", "price": "79 Rs.", "isSpecial": false},
                {"name": "Hakka Noodles", "price": "89 Rs.", "isSpecial": false},
                {"name": "Paneer Noodles", "price": "99 Rs.", "isSpecial": false},
                {"name": "Schezwan Noodles", "price": "119 Rs.", "isSpecial": true}
            ]
        },
        {
            "category": "Beverages 🥤",
            "items": [
                {"name": "Cold Coffee", "price": "89 Rs.", "isSpecial": false},
                {"name": "Hot Coffee", "price": "79 Rs.", "isSpecial": false},
                {"name": "Masala Chai", "price": "69 Rs.", "isSpecial": false},
                {"name": "Virgin Mojito", "price": "119 Rs.", "isSpecial": false},
                {"name": "Lemonade", "price": "99 Rs.", "isSpecial": false}
            ]
        },
        {
            "category": "Desserts 🍰",
            "items": [
                {"name": "Chocolate Brownie with Ice Cream", "price": "179 Rs.", "isSpecial": false},
                {"name": "Classic Cheesecake", "price": "199 Rs.", "isSpecial": false},
                
            ]
        }
    ];

    // Function to generate and display the menu from the JSON data
    function displayMenu(data) {
        const menuContainer = document.getElementById('dynamic-menu-container');
        if (!menuContainer) return;
        
        menuContainer.innerHTML = ''; // Clear existing content

        data.forEach(category => {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'menu-category';

            const itemsHtml = category.items.map(item => `
                <div class="menu-item ${item.isSpecial ? 'special-item' : ''}">
                    <span class="item-name">${item.name}</span>
                    <span class="item-price">${item.price}</span>
                </div>
            `).join('');

            categoryDiv.innerHTML = `
                <h3 class="category-title">${category.category}</h3>
                <div class="menu-items">
                    ${itemsHtml}
                </div>
            `;
            menuContainer.appendChild(categoryDiv);
        });
    }

    // Call the function to display the menu on page load
    displayMenu(menuData);

    // Form submission handling
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showFormStatus('Please enter a valid email address.', 'error');
                return;
            }

            try {
                showFormStatus('Sending message...', 'loading');
                
                // Simulate form submission (replace with actual API call)
                await simulateFormSubmission(data);
                
                showFormStatus('Message sent successfully! We\'ll get back to you soon.', 'success');
                contactForm.reset();
                
            } catch (error) {
                console.error('Error submitting form:', error);
                showFormStatus('Failed to send message. Please try again later.', 'error');
            }
        });
    }

    // Helper function to show form status
    function showFormStatus(message, type) {
        if (!formStatus) return;
        
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 5000);
        }
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Simulate form submission (replace with actual API call)
    async function simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 90% success rate
                if (Math.random() > 0.1) {
                    resolve({ success: true });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }

    // Back to top functionality
    const backToTopButton = document.getElementById('backToTop');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a, .cta-button').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip external links
            if (href.startsWith('http') || href.includes('.html')) {
                return;
            }
            
            e.preventDefault();
            const targetId = href;
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.main-nav')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add loading animation to menu items
    function addMenuAnimations() {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Initialize menu animations after menu is loaded
    setTimeout(addMenuAnimations, 500);

    // Add intersection observer for scroll animations
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all sections for scroll animations
        document.querySelectorAll('.section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(section);
        });
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // Escape key to close mobile menu
        if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
            mobileMenuToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
        }
        
        // Tab key navigation improvements
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });

    // Performance optimization: Lazy load images if any
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Add service worker registration for PWA capabilities
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

    // Console welcome message
    console.log('%c🍽️ Welcome to Skyline Cafe & Restaurant! 🍽️', 
        'color: #e74c3c; font-size: 20px; font-weight: bold;');
    console.log('%cBest food in Kanpur!', 'color: #f39c12; font-size: 16px;');
});