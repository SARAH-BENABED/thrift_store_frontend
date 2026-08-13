import { loadProducts } from "./adminProducts.js";

const token = localStorage.getItem("token") ;
const user = JSON.parse(localStorage.getItem("user")) ;

if(!token || user.role !== "ADMIN") {
    window.location.href = "../pages/index.html"
}


export function hideAddProductForm() {
    disableOverlay() ;
    const form = document.getElementById("addProductForm") ;
    form.classList.remove("active") ;
}

function showAddProductForm() {
    enableOverlay() ;

    const form = document.getElementById("addProductForm") ;
    form.classList.add("active") ;

    form.innerHTML = `
        <input class="add-name" id="addName"  placeholder="Product name" required>
        <input class="add-size" id="addSize"  placeholder="Product size" required>
        <input class="add-price" id="addPrice"  placeholder="Product price" required>
        <input class="add-image-URL" id="addImageURL"  placeholder="Product's image URL " required>
        <div class="button-section">
            <button type="button" class="close-btn" id="closeBtn">Close</button>
            <button type="submit" class="save-btn">Save</button>
        </div>
    ` ;
    form.onsubmit = async(event) => {
        event.preventDefault() ;

        const saveBtn = form.querySelector(".save-btn") ;
        saveBtn.disabled = true ;

        const name = document.getElementById("addName").value ;
        const size = document.getElementById("addSize").value ;
        const price = document.getElementById("addPrice").value ;
        const imageURL = document.getElementById("addImageURL").value ;

        const product = {
            name : name,
            size : size,
            price : price,
            imageURL : imageURL
        }

        const response = await fetch("https://thrift-store-springboot-2.onrender.com/products/add",{
            method : "POST",
            headers : {   
                "Content-Type": "application/json" ,
                "Authorization" : "Bearer " + token
            } ,
            body : JSON.stringify(product)  
        }) ;
        if(response.ok) {
            form.innerHTML = `
               <p class="success-msg">Product Added !   Redirecting in few seconds ...</p>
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

    } ;

    const closeBtn = document.getElementById("closeBtn") ;
    closeBtn.onclick = () => {
        hideAddProductForm() ;
    } ;

    
}

function closeSideBar() {
    document.getElementById("sideBar").classList.remove("open") ;
}

export function disableOverlay() {
    document.getElementById("overlay").classList.remove("active") ;
}

function openSideBar() {
    document.getElementById("sideBar").classList.add("open") ;
}

export function enableOverlay() {
    document.getElementById("overlay").classList.add("active") ;
}

async function loadHeader() {

    try {
        const responseHeader = await fetch("../pages/adminHeader.html") ;
        const responseSideBar = await fetch("../pages/adminSideBar.html") ;
        if(!responseHeader.ok || !responseSideBar.ok) {
            throw new Error("Failed to load header")
        }
        
        const headerData = await responseHeader.text() ;
        const sideBarData = await responseSideBar.text() ;

        document.getElementById("headerContainer").innerHTML = headerData ;
        document.getElementById("sideBarContainer").innerHTML = sideBarData ;

        const menuToggle = document.getElementById("menuToggle") ;
        const closeBtn = document.getElementById("closeSideBar") ;
        const logoutBtn = document.getElementById("logoutBtn") ;
        const addProductBtn = document.getElementById("addProductBtn") ;
        const allOrdersBtn = document.getElementById("allOrdersBtn")

        if(menuToggle && closeBtn && logoutBtn && addProductBtn) {

            menuToggle.addEventListener("click", () => {
                openSideBar() ;
                enableOverlay() ;
            }) ;

            closeBtn.addEventListener("click", () => {
                closeSideBar();
                disableOverlay() ;
            }) ;

            logoutBtn.addEventListener("click", () => {
                localStorage.removeItem("user") ;
                localStorage.removeItem("token") ;
                window.location.href = "../pages/index.html" ;
            }) ;

            addProductBtn.addEventListener("click" , () => {
                closeSideBar() ;
                showAddProductForm() ;

            }) ;

            allOrdersBtn.addEventListener("click", () => {
                closeSideBar() ;
                disableOverlay() ;
                window.location.href = "../pages/adminAllOrders.html" ;
            }) ;




        }

    } catch(error) {
        console.error(error) ;
    }
}

loadHeader() ;

