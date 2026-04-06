/**
 * Cart Page JavaScript
 * Handles cart item quantity updates and removal via AJAX
 */

// Update cart item quantity via AJAX
function updateCartItem(itemId, quantity) {
    fetch(`/update-cart/${itemId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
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
}

// Remove cart item via AJAX
function removeCartItem(itemId) {
    if (!confirm('Remove this item from your cart?')) return;
    
    fetch(`/remove-from-cart/${itemId}`, {
        method: 'POST'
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
            
            // Check if cart is empty
            const cartItems = document.querySelectorAll('.cart-item');
            if (cartItems.length === 0) {
                document.getElementById('cart-content').innerHTML = `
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
        }
    })
    .catch(error => console.error('Error:', error));
}
