function closeSideBar() {
    document.getElementById("sideBar").classList.remove("open") ;
}
function disableOverlay() {
    document.getElementById("overlay").classList.remove("active") ;
}
function openSideBar() {
    document.getElementById("sideBar").classList.add("open") ;
}
function enableOverlay() {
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
                

            }) ;




        }

    } catch(error) {
        console.error(error) ;
    }
}

loadHeader() ;