const personIcon = document.getElementById("personIconContainer") ;
const overlay = document.getElementById("overlay")
const closePanel = document.getElementById("closePanel") ;
const link = document.getElementById("goRegisterLogin") ;
const panelTitle = document.getElementById("panelTitle") ;
const form = document.getElementById("authForm") ;

let mode = "Login" ;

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
        form.innerHTML =  `
            <input type="email" id="authEmail" placeholder="Email" class="auth-email" required>
            <input type="password" id="authPassword" placeholder="Password" class="auth-password" required>
            <button type="submit">Login</button>
        `
        link.innerText = "Don't have an account ? Register" ;

        link.onclick = () => {
            mode = "Register"
            renderContent()
        }

    }
    else if(mode === "Register") {
        panelTitle.innerText = "Register" ;
        form.innerHTML =  `
            <input id="authName" placeholder="Name" class="auth-name" required>
            <input type="email" id="authEmail" placeholder="Email" class="auth-email" required>
            <input type="tel" id="authPhone" placeholder="Phone number" class="auth-phone" required>
            <input type="password" id="authPassword" placeholder="Password" class="auth-password" required>
            <button type="submit" id="registerBtn">Register</button>
        `
        link.innerText = "Already have an account ? Login" ;
        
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

           window.location.href = "../pages/index.html#" ;
        }) ;
            
        

        link.onclick = () => {
            mode = "Login"
            renderContent()
        }
    } 
}
