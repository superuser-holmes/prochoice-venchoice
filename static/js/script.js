// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuBar = document.querySelector('.menu-bar');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = menuBar.querySelector('i');

    menuBar.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('bi-list');
            menuIcon.classList.add('bi-x');
        } else {
            menuIcon.classList.remove('bi-x');
            menuIcon.classList.add('bi-list');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('bi-x');
            menuIcon.classList.add('bi-list');
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add smooth reveal on scroll for cards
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

    // Observe cards for animation
    document.querySelectorAll('.about-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ==================== CART AJAX FUNCTIONS ====================

    // Add to cart via AJAX (for homepage products)
    window.addToCartAjax = function(event, productId, form) {
        event.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Adding...';
        
        fetch('/add-to-cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: `product_id=${productId}&quantity=1`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update cart badge
                updateCartBadge(data.cart_count);
                
                // Show success feedback
                btn.textContent = 'Added! ✓';
                btn.style.backgroundColor = 'var(--primary)';
                btn.style.color = 'white';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                }, 2000);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            btn.textContent = 'Error!';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        });
    };

    // Add to cart via AJAX (for products page with quantity selector)
    window.addToCart = function(event, productId, btnIndex) {
        event.preventDefault();
        const form = event.target;
        const quantity = form.querySelector('input[name="quantity"]').value;
        const btnText = document.getElementById('btn-text-' + btnIndex);
        const originalText = btnText.textContent;
        
        // Show loading state
        btnText.textContent = 'Adding...';
        
        fetch('/add-to-cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: `product_id=${productId}&quantity=${quantity}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update cart badge
                updateCartBadge(data.cart_count);
                
                // Show success feedback
                btnText.textContent = 'Added! ✓';
                btnText.parentElement.style.backgroundColor = 'var(--primary)';
                btnText.parentElement.style.color = 'white';
                
                setTimeout(() => {
                    btnText.textContent = originalText;
                    btnText.parentElement.style.backgroundColor = '';
                    btnText.parentElement.style.color = '';
                }, 2000);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            btnText.textContent = 'Error!';
            setTimeout(() => {
                btnText.textContent = originalText;
            }, 2000);
        });
    };

    // Update cart item quantity via AJAX
    window.updateCartItem = function(itemId, quantity) {
        fetch(`/update-cart/${itemId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: `quantity=${quantity}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update subtotal display
                document.getElementById('subtotal-' + itemId).innerHTML = 
                    '<p>₦' + data.subtotal.toFixed(2) + '</p>';
                // Update total display
                document.getElementById('cart-total').innerHTML = 
                    '₦' + data.total.toFixed(2);
            }
        })
        .catch(error => console.error('Error:', error));
    };

    // Remove cart item via AJAX
    window.removeCartItem = function(itemId) {
        if (!confirm('Remove this item from your cart?')) return;
        
        fetch(`/remove-from-cart/${itemId}`, {
            method: 'POST',
            headers: {
                'X-Requested-With': 'XMLHttpRequest'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Remove item from DOM
                const itemElement = document.getElementById('cart-item-' + itemId);
                if (itemElement) {
                    itemElement.remove();
                }
                // Update total display
                document.getElementById('cart-total').innerHTML = 
                    '₦' + data.total.toFixed(2);
                
                // Update cart badge
                const cartContent = document.getElementById('cart-content');
                const cartItems = document.querySelectorAll('.cart-item');
                
                if (cartItems.length === 0) {
                    cartContent.innerHTML = `
                        <div class="empty-cart">
                            <i class="bi bi-cart-x"></i>
                            <h3>Your cart is empty</h3>
                            <p>Add some wellness products to get started!</p>
                            <a href="/products" class="btn">
                                <i class="bi bi-shop"></i> Browse Products
                            </a>
                        </div>
                    `;
                }
                
                // Update badge with remaining count
                updateCartBadge(cartItems.length);
            }
        })
        .catch(error => console.error('Error:', error));
    };

    // Update cart badge in navigation
    function updateCartBadge(count) {
        const cartBadge = document.getElementById('desktop-cart-badge');
        if (cartBadge) {
            cartBadge.textContent = count;
            if (count > 0) {
                cartBadge.style.display = 'flex';
            } else {
                cartBadge.style.display = 'none';
            }
        }
        
        // Also update mobile cart badge if exists
        const mobileCartBadge = document.querySelector('.mobile-cart-badge');
        if (mobileCartBadge) {
            mobileCartBadge.textContent = count;
            if (count > 0) {
                mobileCartBadge.style.display = 'flex';
            } else {
                mobileCartBadge.style.display = 'none';
            }
        }
    }
});
