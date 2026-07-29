import { updateCartBadge } from "./cart.js";

const addToCartBtn = document.querySelector(".add-to-cart-btn") ;

updateCartBadge() ;

const API_URL = "http://localhost:8080/products";

addToCartBtn.addEventListener("click", ()=>{
    let cartCount = parseInt(localStorage.getItem("cartCount")) ;
    cartCount++
    localStorage.setItem("cartCount", cartCount) ;
    updateCartBadge() ;

}) ;

async function loadProduct() {

    const params = new URLSearchParams(window.location.search) ;
    const productId = params.get("id") ;

    const response = await fetch(API_URL) ;
    const products = await response.json() ;

    const product = products.find(p => p.id == productId) ;
    document.getElementById("productImage").src = product.imageURL ;
    document.getElementById("productName").innerText = product.name ;
    document.getElementById("productSize").innerText = "Size : " + product.size ;
    document.getElementById("productPrice").innerHTML = product.price + " $" ;
}
loadProduct() ;