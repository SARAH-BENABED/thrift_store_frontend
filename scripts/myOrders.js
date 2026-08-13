const token = localStorage.getItem("token") ;

if(!token) {
    window.location.href = "../pages/index.html" ;
}

const response = await fetch("https://thrift-store-springboot-2.onrender.com/orders/my-orders",{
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
            <p class="empty-text"> You have no orders </p>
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

                <div class="order-id">Order #${order.id}</div>
                <div class="order-total-price">
                    <span class="total">Total</span>   
                    <span class="price">${order.totalPrice} $</span>
                </div>

                <div class="bottom-part">
                    <div class="order-placed-at">
                        <span class="placed-at">Placed at : </span>
                        <span class="date">${date}</span>
                    </div>

                    <div class="status">
                        ${order.orderStatus}
                    </div>
                </div>
                

        ` ;
        const divider = document.createElement("hr") ;
        divider.classList.add("divider") ;
        const orderItemsGrid = document.createElement("div") ;
        orderItemsGrid.classList.add("order-items-grid") ;
        order.orderItems.forEach(orderItem => {
            orderItemsGrid.innerHTML += `
                <div class="order-item-card">

                    <img src="${orderItem.productImageURL}" class="order-item-img">

                    <div class="order-item-info">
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


