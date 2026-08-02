const model = document.getElementById("checkoutModel") ;
const form = document.getElementById("checkoutForm")
const closeModel = document.getElementById("closeModel") ;

const token = localStorage.getItem("token") ;
const headers = {
    "Content-Type": "application/json"
} ;
if(token) {
    headers["Authorization"] = `Bearer ${token}` ;
}

checkoutBtn.addEventListener("click", () => {
    model.classList.remove("hidden") ;
    const user = JSON.parse(localStorage.getItem("user")) ;

    if(user) {
        const nameInput = document.getElementById("userName") ;
        const emailInput = document.getElementById("userEmail") ;
        const phoneInput = document.getElementById("userPhone") ;

        nameInput.value = user.name ;
        emailInput.value = user.email ;
        phoneInput.value = user.phoneNum ;

        nameInput.readOnly = true ;
        emailInput.readOnly = true ;
        phoneInput.readOnly = true ;
    }
}) ;

closeModel.addEventListener("click", () => {
    model.classList.add("hidden") ;
}) ;

form.addEventListener("submit", async(e) => {

    e.preventDefault() ;

    const cart = JSON.parse(localStorage.getItem("cart")) ;

    const order = {
        guestName: document.getElementById("userName").value ,
        guestEmail: document.getElementById("userEmail").value ,
        guestPhone: document.getElementById("userPhone").value ,
        orderItems: [] ,
    } ;

    cart.forEach(item => {

        const orderItem = {
            productId: item.id,
            productImageURL: item.imageURL,
            quantity:item.quantity  
        } ;
        order.orderItems.push(orderItem)
        
    });

    const response = await fetch("http://localhost:8080/orders/send",{
        method: "POST",
        headers : headers,
        body: JSON.stringify(order) 
    }) ;
    const data = response.text() ;
    console.log(data) ;
    if(response.status === 401) {
        localStorage.removeItem("token") ;
        window.location.href = "../pages/index.html" ;
        return ;
    }

    form.innerHTML = `
     <p class="order-placed-text">Order placed !</p>
     <button id="closeBtn" class="close-btn">Close</button>
    `
    localStorage.removeItem("cart") ;

    const closeBtn = document.getElementById("closeBtn") ;

    closeBtn.addEventListener("click", () => {
        window.location.href = "../pages/index.html" ;
    }) ;
}) ;