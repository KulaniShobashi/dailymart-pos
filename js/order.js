let customerList = JSON.parse(localStorage.getItem("customer")) || [];
let orderList = JSON.parse(localStorage.getItem("placeOrders")) || [];

function loadCustomers(){
    customerList.forEach(customer => {
        document.getElementById("customerSelect")
            .add(new Option(customer.name, customer.id));
    });
}

function displayOrderHistory(){
    let tbody = "";

    orderList.forEach(order => {
        let customer = customerList.find(c => String(c.id) === String(order.customerId));
        let products = order.products.map(p => p.title + " x " + p.quantity).join(", ");

        tbody += `
        <tr>
            <td>${order.id}</td>
            <td>${customer ? customer.name : order.customerId}</td>
            <td>${products}</td>
            <td>${Number(order.subtotal).toFixed(2)}</td>
            <td>${Number(order.tax).toFixed(2)}</td>
            <td>${Number(order.finalBill).toFixed(2)}</td>
        </tr>
        `
    });

    document.getElementById("orderTable").innerHTML = tbody;
}

function searchOrder(){
    let id = document.getElementById("orderId").value;
    let order = orderList.find(o => o.id === id);

    if(order){
        document.getElementById("customerSelect").value = order.customerId;
    }else{
        alert("Order not found!");
    }
}

function updateOrder(){
    let id = document.getElementById("orderId").value;
    let order = orderList.find(o => o.id === id);

    if(order){
        order.customerId = document.getElementById("customerSelect").value;

        localStorage.setItem("placeOrders", JSON.stringify(orderList));
        displayOrderHistory();
        clearOrder();
    }else{
        alert("Order not found!");
    }
}

function deleteOrder(){
    let id = document.getElementById("orderId").value;
    let index = orderList.findIndex(o => o.id === id);

    if(index !== -1){
        orderList.splice(index, 1);
        localStorage.setItem("placeOrders", JSON.stringify(orderList));
        displayOrderHistory();
        clearOrder();
    }else{
        alert("Order not found!");
    }
}

function clearOrder(){
    document.getElementById("orderId").value = "";
    document.getElementById("customerSelect").value = "";
}

loadCustomers();
displayOrderHistory();