const model = document.getElementById("checkoutModel") ;
const form = document.getElementById("checkoutForm")
const closeModel = document.getElementById("closeModel") ;

checkoutBtn.addEventListener("click", () => {
    model.classList.remove("hidden") ;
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
        headers : {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order) 
    }) ;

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