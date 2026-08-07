async function loadProducts() {

    const response = await fetch("http://localhost:8080/products/get") ;
    const products = await response.json() ;
   
    const productsGrid = document.getElementById("productsGrid") ;
    productsGrid.innerHTML = "" ;

    products.forEach(product => {
        productsGrid.innerHTML += `
                <div class="product-card">

                    <img src="${product.imageURL}" class="product-image">

                    <div class="product-info">
                        <p class="product-id">Product #${product.id}</p>
                        <p class="product-name">${product.name}</p>
                        <p class="product-price">${product.price} $</p>
                        <p class="product-size">Size ${product.size}</p>
            
                    </div>

                    <div class="control-btns">
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    </div>

                </div>
         ` ;
    });
    
}

loadProducts() ;