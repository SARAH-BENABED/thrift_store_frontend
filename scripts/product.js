import { updateCartBadge, saveCart, addToCart, getCart, cleanCart } from "./cart.js";

const addToCartBtn = document.querySelector(".add-to-cart-btn") ;

cleanCart() ;

const API_URL = "https://thrift-store-springboot-2.onrender.com/products/get";
const params = new URLSearchParams(window.location.search) ;
const productId = params.get("id") ;
const productImageURL = params.get("imageURL") ;
const productPrice = params.get("price") ;
const productSize = params.get("size") ;


addToCartBtn.addEventListener("click", ()=>{
    let cart = getCart();

    const exists = cart.find(item => item.id == productId);

    if (!exists) {
        cart.push({
            id: productId,
            quantity: 1,
            imageURL: productImageURL,
            price : productPrice,
            size : productSize
        });

        saveCart(cart);
        updateCartBadge() ;

    }
}) ;

async function loadProduct() {


    const response = await fetch(API_URL) ;
    const products = await response.json() ;
    const product = products.find(p => p.id == productId) ;
    const productPage = document.getElementById("productPage") ;
    if(product) {
        document.getElementById("productImage").src = product.imageURL ;
        document.getElementById("productName").innerText = product.name ;
        document.getElementById("productSize").innerText = "Size : " + product.size ;
        document.getElementById("productPrice").innerHTML = product.price + " $" ;
    }
    else {
        productPage.innerHTML = "" ;
    }
}
loadProduct() ;
window.addEventListener("pageshow", ()=>{
    cleanCart() ;
    loadProduct() ;
}) ;
