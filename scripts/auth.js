const personIcon = document.getElementById("personIconContainer") ;
const overlay = document.getElementById("overlay")
const closePanel = document.getElementById("closePanel") ;
const panelTitle = document.getElementById("panelTitle") ;
const panelContent = document.getElementById("panelContent") ;

let mode = "Login" ;
if(localStorage.getItem("token") !== null ) {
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
                <div class="error-text" id="errorText"></div>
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
                phoneNum : null
            } ;

            const response = await fetch("http://localhost:8080/auth/login",{
                method : "POST",
                headers : {
                    "Content-Type": "application/json"
                },
                body : JSON.stringify(user) 
           }) ;
           if(response.status === 401) {
                const errorTextElement = document.getElementById("errorText");
                const errorData = await response.text();
                errorTextElement.innerText = errorData;
                return ;
           }
           const data = await response.json() ;
           localStorage.setItem("token", data.token) ;
           localStorage.setItem("user",JSON.stringify(data.user)) ;
           console.log(data.token) ;
           console.log(data.user) ;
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
                <div class="error-text" id="errorText">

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
                phoneNum : phone
            } ;

            const response = await fetch("http://localhost:8080/auth/register",{
                method : "POST",
                headers : {
                    "Content-Type": "application/json"
                },
                body : JSON.stringify(user) 
           }) ;

           if(response.status === 409) {
                const errorTextElement = document.getElementById("errorText");
                const errorData = await response.text();
                errorTextElement.innerText = errorData;
                return ;
           }

           mode = "Login" ;
           renderContent() ;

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
                <button class="my-orders-btn">My Orders</button>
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
    }
}
