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

async function sendCode(email) {

    const response = await fetch(`http://localhost:8080/verify/send?email=${encodeURIComponent(email)}`,
    {
        method : "Post"
    }
    ) ; 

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
        verificationCode : null
    } ;

    cart.forEach(item => {

        const orderItem = {
            productId: item.id,
            productImageURL: item.imageURL,
            quantity:item.quantity  
        } ;
        order.orderItems.push(orderItem)
        
    });

    if(!token) {
        await sendCode(order.guestEmail) ;
        form.innerHTML = `
            <input placeholder="Your code" id="codeInput" required>
            <button type="button" id="verifyBtn">Verify</button>
            
        `
        const verifyBtn = document.getElementById("verifyBtn") ;
        verifyBtn.onclick = async () => {
            const verificationCode = document.getElementById("codeInput").value ;
            order.verificationCode = verificationCode ;
            const response = await fetch("http://localhost:8080/orders/send",{
                method: "POST",
                headers : headers,
                body: JSON.stringify(order) 
            }) ;
            if(!response.ok) {
                const msg = await response.text() ;
                form.innerText = msg ;
                setTimeout(()=>{
                    window.location.href = "../pages/index.html" ;
                }, 5000) ;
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
        }
        return ;
    }
    else {
        const response = await fetch("http://localhost:8080/orders/send",{
            method: "POST",
            headers : headers,
            body: JSON.stringify(order) 
        }) ;
        
        if(!response.ok) {
            localStorage.removeItem("token") ;
            const msg = await response.text() ;
            form.innerText = msg ;
            setTimeout(()=>{
                window.location.href = "../pages/index.html" ;
            }, 5000) ;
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
    }

    
}) ;