const token = localStorage.getItem("token") ;
const user = JSON.parse(localStorage.getItem("user")) ;

if(!token || user.role !== "ADMIN") {
    window.location.href = "../pages/index.html"
}

const response = await fetch("https://thrift-store-springboot-2.onrender.com/orders/all",{
        method : "GET",
        headers : {    
            "Authorization" : "Bearer " + token
        }  
}) ;


if(!response.ok) {
    localStorage.removeItem("token") ;
    localStorage.removeItem("user") ;
    window.location.href = "../pages/index.html" ;
}

const orders = await response.json() ;

function loadOrders() {
    const ordersContainer = document.getElementById("ordersContainer") ;
    if(orders.length === 0) {
        ordersContainer.classList.remove("orders-container") ;
        ordersContainer.classList.add("empty") ;
        ordersContainer.innerHTML = `
            <img src="../images/empty-order-page.png" class="empty-orders-page-img">
            <p class="empty-text"> no orders </p>
        `
        return ;
    }
    ordersContainer.classList.remove("empty") ;
    ordersContainer.classList.add("orders-container") ;
    orders.forEach(order => {
        const orderContainer = document.createElement("div") ;
        orderContainer.classList.add("order-container") ;

        const orderHeader = document.createElement("div") ;
        orderHeader.classList.add("order-header") ;

        const date = new Date(order.placedAt).toLocaleString() ;

        orderHeader.innerHTML = `
            <div class="all-info">
                <div class="order-info">

                    <div class="order-id">Order #${order.id}</div>

                    <div class="order-total-price">
                        <span class="total">Total</span>   
                        <span class="price">${order.totalPrice} $</span>
                    </div>

                    <div class="bottom-section">

                        <div class="order-placed-at">
                            <span class="placed-at">Placed at : </span>
                            <span class="date">${date}</span>
                        </div>

                        <div class="order-status">

                        </div>

                    </div>

                </div>

                <div class="customer-info">

                    <div class="customer-name">
                        <span class="left-part">Customer name : </span>
                        <span class="right-part">${order.guestName}</span>
                    </div>

                    <div class="customer-email">
                        <span class="left-part">Customer email : </span>
                        <span class="right-part">${order.guestEmail}</span>
                    </div>

                    <div class="customer-phone">
                        <span class="left-part">Customer phone : </span>
                        <span class="right-part">${order.guestPhone}</span>
                    </div>
                    
                </div>
            </div>
    
        ` ;
        const orderStatus = orderHeader.querySelector(".order-status") ;
        
        const statusDropdown = document.createElement("div") ;
        statusDropdown.classList.add("status-dropdown") ;

        const statusBtn = document.createElement("button") ;
        statusBtn.classList.add("status-btn") ;

        statusBtn.innerHTML =  ` 
            <span class="status-text">${order.orderStatus}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right arrow" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
            </svg>
    ` ;

        if(order.orderStatus === "DELIVERED" || order.orderStatus === "CANCELLED") {
            statusBtn.disabled = true ;
            statusBtn.style.cursor = "default" ;
            statusBtn.style.opacity = "0.6" ;
        }

        const statusOptions = document.createElement("div") ;
        statusOptions.classList.add("status-options") ;

        const statusIcons = {
            PENDING :  `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-hourglass status-icon" viewBox="0 0 16 16">
                    <path d="M2 1.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-1v1a4.5 4.5 0 0 1-2.557 4.06c-.29.139-.443.377-.443.59v.7c0 .213.154.451.443.59A4.5 4.5 0 0 1 12.5 13v1h1a.5.5 0 0 1 0 1h-11a.5.5 0 1 1 0-1h1v-1a4.5 4.5 0 0 1 2.557-4.06c.29-.139.443-.377.443-.59v-.7c0-.213-.154-.451-.443-.59A4.5 4.5 0 0 1 3.5 3V2h-1a.5.5 0 0 1-.5-.5m2.5.5v1a3.5 3.5 0 0 0 1.989 3.158c.533.256 1.011.791 1.011 1.491v.702c0 .7-.478 1.235-1.011 1.491A3.5 3.5 0 0 0 4.5 13v1h7v-1a3.5 3.5 0 0 0-1.989-3.158C8.978 9.586 8.5 9.052 8.5 8.351v-.702c0-.7.478-1.235 1.011-1.491A3.5 3.5 0 0 0 11.5 3V2z"/>
                </svg>
            ` ,
            CONFIRMED : `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle status-icon" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                    <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/>
                </svg>
                
            ` ,
            DELIVERED :  `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck status-icon" viewBox="0 0 16 16">
                    <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"/>
                </svg>
            ` ,
            CANCELLED :  `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle status-icon" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                    <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                </svg>
            `
        } ;
        
        ["PENDING", "CONFIRMED" , "DELIVERED" , "CANCELLED"].forEach((status) => {
            const option = document.createElement("div") ;
            option.classList.add("option") ;
            option.innerHTML =  `
                ${statusIcons[status]}
                <span class="status-option">${status}</span>
                
            ` ;

            option.addEventListener("click" , async () => {
                const newStatus = status ;
                 
                const response = await fetch(`https://thrift-store-springboot-2.onrender.com/orders/${order.id}/orderStatus`,{
                    method : "PATCH",
                    headers : {
                        "Content-Type": "application/json",
                        "Authorization" : "Bearer " + token
                    } ,
                    body : JSON.stringify({orderStatus : newStatus})
                }) ;

                if(!response.ok) {
                    window.location.href = "../pages/index.html" ;
                    return ;
                }

                statusBtn.querySelector(".status-text").textContent = newStatus ;
                statusOptions.classList.remove("show") ;


            }) ;

            statusOptions.appendChild(option) ;

        }) ;

        statusBtn.addEventListener("click", () => {
            statusOptions.classList.toggle("show") ;
            statusBtn.querySelector(".arrow").classList.toggle("open") ;
        }) ;

        statusDropdown.appendChild(statusBtn) ;
        statusDropdown.appendChild(statusOptions) ;

        orderStatus.appendChild(statusDropdown) ;


        const divider = document.createElement("hr") ;
        divider.classList.add("divider") ;

        const orderItemsGrid = document.createElement("div") ;
        orderItemsGrid.classList.add("order-items-grid") ;

        order.orderItems.forEach(orderItem => {
            orderItemsGrid.innerHTML += `
                <div class="order-item-card">

                    <img src="${orderItem.productImageURL}" class="order-item-img">

                    <div class="order-item-info">

                        <div class="order-item-product-id">Product #${orderItem.productId}</div>
                        <div class="order-item-quantity">x${orderItem.quantity}</div>
                        <div class="order-item-price"> ${orderItem.productPrice} $</div>
                        <div class="order-item-size">Size : ${orderItem.productSize}</div>

                    </div>

                </div>
            ` ;
        }) ;

        orderContainer.appendChild(orderHeader) ;
        orderContainer.appendChild(divider) ;
        orderContainer.appendChild(orderItemsGrid) ;

        ordersContainer.appendChild(orderContainer) ;

    }) ;
    

}

loadOrders() ;