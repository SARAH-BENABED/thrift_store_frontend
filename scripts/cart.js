export function updateCartBadge() {
    const cartBadge = document.querySelector(".cart-badge") ;
    let cartCount = localStorage.getItem("cartCount") || 0 ;
    cartBadge.innerText = cartCount ;
}