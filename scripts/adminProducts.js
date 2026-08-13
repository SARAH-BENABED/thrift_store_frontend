import {hideAddProductForm , disableOverlay, enableOverlay}  from "./adminHeaderSideBar.js";

const token = localStorage.getItem("token") ;

export async function loadProducts() {

    const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/get") ;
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
                        <button class="edit-btn" data-id="${product.id}">Edit</button>
                        <button class="delete-btn" data-id="${product.id}">Delete</button>
                    </div>

                </div>
         ` ;
    });

    attachEvents() ;
    
}


function attachEvents() {

    document.querySelectorAll(".edit-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id ;
            showEditProductForm(id) ;

        }) ;
    }) ;

    document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", async() => {
            const id = btn.dataset.id ;
            btn.disabled = true ;
            await deleteProduct(id) ;
            loadProducts() ;
        })
    })
}
async function showEditProductForm(id) {

    const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/get") ;
    const products = await response.json() ;

    enableOverlay() ;

    const form = document.getElementById("addProductForm") ;
    form.classList.add("active") ;

    form.innerHTML = `
        <input class="edit-name" id="editName"  placeholder="Product name" required>
        <input class="edit-size" id="editSize"  placeholder="Product size" required>
        <input class="edit-price" id="editPrice"  placeholder="Product price" required>
        <input class="edit-image-URL" id="editImageURL"  placeholder="Product's image URL " required>
        <div class="button-section">
            <button type="button" class="close-btn" id="closeBtn">Close</button>
            <button type="submit" class="save-btn">Save</button>
        </div>
    ` ;
    const product = products.find(product => product.id == id) ;

    document.getElementById("editName").value = product.name ;
    document.getElementById("editSize").value = product.size ;
    document.getElementById("editPrice").value = product.price ;
    document.getElementById("editImageURL").value = product.imageURL ;

    form.onsubmit = async(event) => {

        event.preventDefault() ;
        const saveBtn = form.querySelector(".save-btn") ;
        saveBtn.disabled = true ;

        const name = document.getElementById("editName").value ;
        const size = document.getElementById("editSize").value ;
        const price = document.getElementById("editPrice").value ;
        const imageURL = document.getElementById("editImageURL").value ;

        const updatedProduct = {
            name : name,
            size : size,
            price : price,
            imageURL : imageURL
        }

        const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/update/" + product.id,{
            method : "PUT",
            headers : {   
                "Content-Type": "application/json" ,
                "Authorization" : "Bearer " + token
            } ,
            body : JSON.stringify(updatedProduct)  
        }) ;

        if(response.ok) {
            form.innerHTML = `
                <p class="success-msg">Product Updated !   Redirecting in few seconds ...</p>
            `
            setTimeout(()=>{
                window.location.href = "../pages/adminProducts.html" ;
            }, 5000)

        }
        else{
            localStorage.removeItem("token") ;
            localStorage.removeItem("user") ;
            window.location.href = "../pages/index.html"
        }
    
    }  ;

    const closeBtn = document.getElementById("closeBtn") ;
    closeBtn.onclick = () => {
        hideAddProductForm() ;
    } ;


}

async function deleteProduct(id) {

    const responseProducts = await fetch("https://thrift-store-springboot-2.onrender.com/products/get") ;
    const products = await responseProducts.json() ;

    const product = products.find(product => product.id == id) ;

    const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/delete/" + product.id,{
        method : "DELETE",
        headers : {   
            "Content-Type": "application/json" ,
            "Authorization" : "Bearer " + token
        } ,
    }) ;

    if(!response.ok) {
        localStorage.removeItem("token") ;
        localStorage.removeItem("user") ;
        window.location.href = "../pages/index.html"
    }

}

loadProducts() ;
