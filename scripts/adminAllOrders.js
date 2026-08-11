const token = localStorage.getItem("token") ;
const user = JSON.parse(localStorage.getItem("user")) ;

if(!token || user.role !== "ADMIN") {
    window.location.href = "../pages/index.html"
}

const response = await fetch("http://localhost:8080/orders/all",{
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
            <span class="arrow">⌄</span>
        ` ;

        if(order.orderStatus === "DELIVERED" || order.orderStatus === "CANCELLED") {
            statusBtn.disabled = true ;
        }

        const statusOptions = document.createElement("div") ;
        statusOptions.classList.add("status-options") ;
        
        ["PENDING", "CONFIRMED" , "DELIVERED" , "CANCELLED"].forEach((status) => {
            const option = document.createElement("div") ;
            option.classList.add("option") ;
            option.textContent = status ;

            option.addEventListener("click" , async () => {
                const newStatus = status ;
                 
                const response = await fetch(`http://localhost:8080/orders/${order.id}/orderStatus`,{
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