function closeSideBar() {
    document.getElementById("sideBar").classList.remove("open") ;
    document.getElementById("overlay").classList.remove("active") ;
}
function openSideBar() {
    document.getElementById("sideBar").classList.add("open") ;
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
        if(menuToggle && closeBtn && logoutBtn) {

            menuToggle.addEventListener("click", () => {
                openSideBar()
            }) ;

            closeBtn.addEventListener("click", () => {
                closeSideBar()
            }) ;

            logoutBtn.addEventListener("click", () => {
                localStorage.removeItem("user") ;
                localStorage.removeItem("token") ;
                window.location.href = "../pages/index.html" ;
            }) ;


        }

    } catch(error) {
        console.error(error) ;
    }
}

loadHeader() ;