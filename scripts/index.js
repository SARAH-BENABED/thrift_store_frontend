const API_URL = "http://localhost:8080/products";

async function loadProducts() {

    const response = await fetch(API_URL) ;
    const products = await response.json() ;
   

    const productsGrid = document.getElementById("productsGrid") ;
    productsGrid.innerHTML = "" ;

    products.forEach(product => {
         productsGrid.innerHTML += `
             <div class="product-card">

                 <div class="product-image-container">
                     <img src="${product.imageURL}" class="product-image">
                 </div>

                 <div class="product-info">
                     <p class="product-name">${product.name}</p>
                     <p class="product-price">${product.price} $</p>
           
                 </div>

             </div>
         ` ;

    });
    console.log(products) ;
    
}

loadProducts() ;