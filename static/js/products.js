/**
 * Products Page JavaScript
 * Handles add to cart functionality with AJAX
 */

function addToCart(event, productId, btnIndex) {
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
            const cartBadge = document.getElementById('desktop-cart-badge');
            if (cartBadge) {
                cartBadge.textContent = data.cart_count;
                if (data.cart_count > 0) {
                    cartBadge.style.display = 'flex';
                }
            }
            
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
}
