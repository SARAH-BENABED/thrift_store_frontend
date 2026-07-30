const model = document.getElementById("checkoutModel") ;
const form = document.getElementById("checkoutForm")
const closeModel = document.getElementById("closeModel") ;

checkoutBtn.addEventListener("click", () => {
    model.classList.remove("hidden") ;
}) ;

closeModel.addEventListener("click", () => {
    model.classList.add("hidden") ;
}) ;

form.addEventListener("submit", (e) => {

    e.preventDefault() ;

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