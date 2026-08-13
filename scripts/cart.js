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
export async function cleanCart() {

    const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/get") ;
    const products = await response.json() ;
    
    const cart = getCart();

    const cleanedCart = cart.filter(item =>
        products.some(product => product.id == item.id)
    );

    saveCart(cleanedCart);

    updateCartBadge() ;

    
}