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

    const response = await fetch(`https://thrift-store-springboot-2.onrender.com/verify/send?email=${encodeURIComponent(email)}`,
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

    const submitBtn = form.querySelector(".confirm-btn") ;
    submitBtn.disabled = true ;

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
            quantity:item.quantity,
            productPrice: item.price,
            productSize: item.size 
        } ;
        order.orderItems.push(orderItem) ;
        
    });

    if(!token) {
        await sendCode(order.guestEmail) ;
        form.innerHTML = `
            <input placeholder="Your code" id="codeInput" class="code-input" required>
            <button type="button" id="verifyBtn" class="verify-btn">Verify</button>
            
        `
        const verifyBtn = document.getElementById("verifyBtn") ;
        verifyBtn.onclick = async () => {

            verifyBtn.disabled = true ;

            const verificationCode = document.getElementById("codeInput").value ;
            order.verificationCode = verificationCode ;
            const response = await fetch("https://thrift-store-springboot-2.onrender.com/orders/send",{
                method: "POST",
                headers : headers,
                body: JSON.stringify(order) 
            }) ;
            if(!response.ok) {
                const msg = await response.text() ;
                localStorage.removeItem("cart") ;
                form.innerHTML =   ` 
                    <p class="error-msg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle" viewBox="0 0 16 16">
                            <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z"/>
                            <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
                        </svg>
                        ${msg}
                    </p>
                `;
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
        const response = await fetch("https://thrift-store-springboot-2.onrender.com/orders/send",{
            method: "POST",
            headers : headers,
            body: JSON.stringify(order) 
        }) ;
        
        if(!response.ok) {
            localStorage.removeItem("token") ;
            localStorage.removeItem("user") ;
            localStorage.removeItem("cart") ;
            const msg = await response.text() ;
            form.innerHTML =   ` 
                <p class="error-msg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle" viewBox="0 0 16 16">
                        <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z"/>
                        <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
                    </svg>
                    ${msg}
                </p>
            `;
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