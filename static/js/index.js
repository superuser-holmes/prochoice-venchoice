/**
 * Home Page JavaScript
 * Handles add to cart functionality for featured products
 */

function addToCartAjax(event, productId, form) {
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
            const cartBadge = document.getElementById('desktop-cart-badge');
            if (cartBadge) {
                cartBadge.textContent = data.cart_count;
                if (data.cart_count > 0) {
                    cartBadge.style.display = 'flex';
                }
            }
            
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
}
