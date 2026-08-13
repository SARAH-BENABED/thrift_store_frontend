const personIcon = document.getElementById("personIconContainer") ;
const overlay = document.getElementById("overlay")
const closePanel = document.getElementById("closePanel") ;
const panelTitle = document.getElementById("panelTitle") ;
const panelContent = document.getElementById("panelContent") ;

async function sendCode(email) {

    const response = await fetch(`https://thrift-store-springboot-2.onrender.com/verify/send?email=${encodeURIComponent(email)}`,
    {
        method : "Post"
    }
    ) ; 

}

let mode = "Login" ;
if(localStorage.getItem("token") !== null && JSON.parse(localStorage.getItem("user")).role !== "ADMIN") {
    mode = "user" ;
}

personIcon.addEventListener("click", () => {
    overlay.classList.remove("hidden") ;
    setTimeout(() => {
        overlay.classList.add("show") ;
    }, 10)
    renderContent() ;
}) ;

closePanel.addEventListener("click", () => {
    overlay.classList.remove("show") ;

    setTimeout(() => {
        overlay.classList.add("hidden") ;
    }, 500) ;
    
}) ;



function renderContent() {

    if(mode === "Login") {
        panelTitle.innerText = "Login" ;
        panelContent.innerHTML =  `
            <form id="authForm" class="auth-form">
                <input type="email" id="authEmail" placeholder="Email" class="auth-email" required>
                <input type="password" id="authPassword" placeholder="Password" class="auth-password" required>
                <button type="submit">Login</button>
            </form>
            <a href="#" id="goRegisterLogin" class="go-register-login"></a>
        `
        const link = document.getElementById("goRegisterLogin") ;
        link.innerText = "Don't have an account ? Register" ;
        const form = document.getElementById("authForm") ;

        form.addEventListener("submit", async(event) => {

            event.preventDefault() ;

            const email = document.getElementById("authEmail").value ;
            const password = document.getElementById("authPassword").value ;

            let user = {
                name : null,
                email : email,
                password : password,
                phoneNum : null,
                role : null
            } ;

            const response = await fetch("https://thrift-store-springboot-2.onrender.com/auth/login",{
                method : "POST",
                headers : {
                    "Content-Type": "application/json"
                },
                body : JSON.stringify(user) 
           }) ;
           if(response.status === 401) {
                const errorTextElement = document.getElementById("errorText");
                const errorData = await response.text();
                panelContent.innerHTML = `
                    <p class="error-text">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle" viewBox="0 0 16 16">
                                <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z"/>
                                <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
                            </svg>
                            ${errorData}
                    </p>
                `;
                setTimeout(()=>{
                        window.location.href = "../pages/index.html" ;
                }, 5000) ;
                return ;
           }
           const data = await response.json() ;
           localStorage.setItem("token", data.token) ;
           localStorage.setItem("user",JSON.stringify(data.user)) ;
           if(data.user.role === "ADMIN") {
                window.location.href = "../pages/adminProducts.html" ;
                return ;
           }
           mode = "user" ;
           renderContent() ;
        }) ;

        link.onclick = () => {
            mode = "Register" ;
            renderContent() ;
        }

    }
    else if(mode === "Register") {
        panelTitle.innerText = "Register" ;
        panelContent.innerHTML =  `
            <form id="authForm" class="auth-form">
                <input id="authName" placeholder="Name" class="auth-name" required>
                <input type="email" id="authEmail" placeholder="Email" class="auth-email" required>
                <input type="tel" id="authPhone" placeholder="Phone number" class="auth-phone" required>
                <input type="password" id="authPassword" placeholder="Password" class="auth-password" required>

                </div>
                <button type="submit" id="registerBtn">Register</button>
            </form>
            <a href="#" id="goRegisterLogin" class="go-register-login"></a>
        `
        const link = document.getElementById("goRegisterLogin") ;
        link.innerText = "Already have an account ? Login" ;
        const form = document.getElementById("authForm") ;

        form.addEventListener("submit", async(event) => {

            event.preventDefault() ;

            const name = document.getElementById("authName").value ;
            const email = document.getElementById("authEmail").value ;
            const phone = document.getElementById("authPhone").value ;
            const password = document.getElementById("authPassword").value ;

            const user = {
                name : name,
                email : email,
                password : password,
                phoneNum : phone,
                verificationCode : null
            } ;

            await sendCode(user.email) ;
            panelContent.innerHTML = `
                <input placeholder="Your code" id="codeInput" class="Vcode-input" required>
                <button type="button" id="verifyBtn" class="verify-code-btn">Verify</button>
                
            `
            const verifyBtn = document.getElementById("verifyBtn") ;
            verifyBtn.onclick = async () => {
                const verificationCode = document.getElementById("codeInput").value ;
                user.verificationCode = verificationCode ;

                const response = await fetch("https://thrift-store-springboot-2.onrender.com/auth/register",{
                    method : "POST",
                    headers : {
                        "Content-Type": "application/json"
                    },
                    body : JSON.stringify(user) 
                }) ;

                if(!response.ok) {
                    const msg = await response.text() ;
                    panelContent.innerHTML =   ` 
                        <p class="error-text">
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
                mode = "Login" ;
                renderContent() ;

            }

          
        }) ;
            
        

        link.onclick = () => {
            mode = "Login"
            renderContent() ;
        }
    } 
    else if(mode === "user") {
        panelTitle.innerText = "My Account" ;
        const user = JSON.parse(localStorage.getItem("user")) ;

        panelContent.innerHTML = `

            <div class="account">
          
                <div class = "user-circle">
                    ${user.name.charAt(0).toUpperCase()}
                </div>

                <p class="user-name"> ${user.name} </p>
                <button class="my-orders-btn" id="myOrdersBtn">My Orders</button>
                <button class="log-out-btn" id="logoutBtn">
                    <img src="../icons/box-arrow-right.svg" class="logout-icon">
                    Log out
                </button>
            </div>

        ` ;
        const logoutBtn = document.getElementById("logoutBtn") ;
        logoutBtn.onclick = () => {
            localStorage.removeItem("user") ;
            localStorage.removeItem("token") ;
            mode = "Login" ;
            renderContent() ;
        }
        const myOrdersBtn = document.getElementById("myOrdersBtn") ;
        myOrdersBtn.onclick = () => {

            window.location.href = "../pages/myOrders.html" ;
         
        }
    }
}
