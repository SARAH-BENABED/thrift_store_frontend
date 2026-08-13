import { getCart, saveCart, updateCartBadge, isEmpty , cleanCart} from "./cart.js";

const emptyCartElement = document.getElementById("emptyCart")
const checkoutContainer = document.querySelector(".checkout-container")
const cartItemsContainer = document.getElementById("cartItems") ;
const totalPriceElement = document.getElementById("totalPrice") ;
const API_URL = "https://thrift-store-springboot-2.onrender.com/products/get";


async function loadCart() {
    await cleanCart() ;
    const cart = getCart() ;
   if(cart.length === 0) {
       checkoutContainer.classList.add("hidden") ;
       emptyCartElement.classList.remove("hidden") ;
       return ;
   }
   else{
       checkoutContainer.classList.remove("hidden") ;
       emptyCartElement.classList.add("hidden") ;
    }
    
    const response = await fetch(API_URL) ;
    const products = await response.json() ;

    cartItemsContainer.innerHTML = "" ;
    totalPriceElement.innerHTML = "" ;
    
    let total = 0 ;

    cart.forEach(item => {
        const product = products.find(p => p.id == item.id) ;
        if(product) {
            const itemTotal = product.price * item.quantity ;
            total += itemTotal ;

            cartItemsContainer.innerHTML += `
                <div class="cart-item">

                    <div class="cart-item-image-container">
                        <img  src="${product.imageURL}" class="cart-item-image">
                    </div>

                    <div class="item-info">

                        <p class="cart-item-name">${product.name}</p>
                        <p class="cart-item-price">${product.price} $</p>
                        <p class="cart-item-size">Size : ${product.size}</p>
                        <div class="quantity-controller">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="item-quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>

                            <button class="delete-btn" data-id="${item.id}">
                                <img src="../icons/trash.svg" class="trash-icon">
                            </button>
                        </div>

                    </div>

                </div>
                
                
            `
        }
        
        
    });
    totalPriceElement.innerHTML += `
        <div class="total-word">Total</div>
        <div class="total-price">${total} $</div>
    `
    attachEvents();
}

function attachEvents() {
    const cart = getCart() ;
    document.querySelectorAll(".plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id ;
            const item = cart.find(item => item.id == id) ;
            if(item.quantity<5) {
                item.quantity++ ;
            }   
            saveCart(cart) ;
            loadCart() ;
            updateCartBadge() ;

        }) ;
    }) ;
    document.querySelectorAll(".minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id ;
            const item = cart.find(item => item.id == id) ;
            if(item.quantity>1) {
                item.quantity--
            }
            saveCart(cart) ;
            loadCart() ;
            updateCartBadge() ;

        }) ;
    }) ;
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id ;
            let newCart = cart.filter(item => item.id != id) ;
            saveCart(newCart) ;
            loadCart() ;
            updateCartBadge() ;

        }) ;
    }) ;
}

loadCart() ;

window.addEventListener("pageshow", ()=>{
    cleanCart() ;
    loadCart() ;
}) ;
