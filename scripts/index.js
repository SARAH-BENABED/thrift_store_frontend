import { updateCartBadge, cleanCart } from "./cart.js";
window.addEventListener("pageshow", ()=>{
    cleanCart() ;
    loadProducts() ;
}) ;

const API_URL = "https://thrift-store-springboot-2.onrender.com/products/get";

async function loadProducts() {

    const response = await fetch(API_URL) ;
    const products = await response.json() ;
   

    const productsGrid = document.getElementById("productsGrid") ;
    productsGrid.innerHTML = "" ;

    products.forEach(product => {
         productsGrid.innerHTML += `
             <a href="../pages/product.html?id=${product.id}&imageURL=${product.imageURL}&price=${product.price}&size=${product.size}" class="product-link">
                <div class="product-card">

                    <div class="product-image-container">
                        <img src="${product.imageURL}" class="product-image">
                    </div>

                    <div class="product-info">
                        <p class="product-name">${product.name}</p>
                        <p class="product-price">${product.price} $</p>
            
                    </div>

                </div>
             </a>
         ` ;

    });
    
    
}



loadProducts() ;