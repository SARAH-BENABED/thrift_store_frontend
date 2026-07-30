export function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
export function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart)) ;
}

export function updateCartBadge() {
    const cartBadge = document.querySelector(".cart-badge") ;
    const cart = getCart() ;
    const cartCount = cart.reduce((sum, item) => sum+item.quantity, 0) ;
    cartBadge.innerText = cartCount ;
}

export function addToCart(productId) {
    let cart = getCart() ;

    const existingProduct = cart.find(item => item.id == productId) ;

    if(!existingProduct) {
        cart.push({id : productId, quantity : 1}) ;
    }
    saveCart(cart) ;
}

export function isEmpty(cart) {
    if(cart.length === 0) {
        return true ;
    }
    else return false ;
}