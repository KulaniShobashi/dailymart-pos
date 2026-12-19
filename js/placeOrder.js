let customerList = JSON.parse(localStorage.getItem("customer")) || [];
let productList = JSON.parse(localStorage.getItem("products")) || [];
let placeOrderList = JSON.parse(localStorage.getItem("placeOrders")) || [];
let cartList = [];

function loadCustomers(){
    customerList.forEach(customer => {
        document.getElementById("customerSelect")
            .add(new Option(customer.name, customer.id));
    });
}

function loadProducts(){
    productList.forEach(product => {
        document.getElementById("productSelect")
            .add(new Option(product.title, product.id));
    });
}

function selectProduct(){
    let id = document.getElementById("productSelect").value;
    let product = productList.find(p => String(p.id) === id);

    document.getElementById("unitPrice").value = product ? product.price : "";
    document.getElementById("availableStock").value = product ? product.stock : "";
}

function addToCart(){
    let id = document.getElementById("productSelect").value;
    let product = productList.find(p => String(p.id) === id);
    let quantity = Number(document.getElementById("orderQuantity").value);

    if (!product || quantity <= 0 || !Number.isInteger(quantity)){
        alert("Enter valid product details!");
        return;
    }

    let existing = cartList.find(p => String(p.id) === id);
    let totalQuantity = quantity + (existing ? existing.quantity : 0);

    if (totalQuantity > Number(product.stock)){
        alert("Not enough stock!");
        return;
    }

    if (existing){
        existing.quantity = totalQuantity;
        existing.subtotal = existing.price * totalQuantity;
    }else{
        cartList.push({
            id: product.id,
            title: product.title,
            price: Number(product.price),
            quantity: quantity,
            subtotal: product.price * quantity
        });
    }

    displayCart();
    clearOrderFields();
}

function displayCart(){
    let tbody = "";

    cartList.forEach((product, index) => {
        tbody += `
        <tr>
            <td>${product.id}</td>
            <td>${product.title}</td>
            <td>${product.price}</td>
            <td>${product.quantity}</td>
            <td>${product.subtotal.toFixed(2)}</td>
            <td>
                <button onclick="removeFromCart(${index})">Remove</button>
            </td>
        </tr>
        `
    });

    document.getElementById("cartTable").innerHTML = tbody;
    calculateTotal();
}

function calculateTotal(){
    let subtotal = 0;

    cartList.forEach(product => {
        subtotal += product.subtotal;
    });

    subtotal = Number(subtotal.toFixed(2));
    let tax = Number((subtotal * 0.10).toFixed(2));
    let finalBill = subtotal + tax;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("tax").textContent = tax.toFixed(2);
    document.getElementById("finalBill").textContent = finalBill.toFixed(2);
}

function removeFromCart(index){
    cartList.splice(index, 1);
    displayCart();
}

function clearOrderFields(){
    document.getElementById("productSelect").value = "";
    document.getElementById("unitPrice").value = "";
    document.getElementById("availableStock").value = "";
    document.getElementById("orderQuantity").value = "";
}

function placeOrder(){
    let order = {
        id: document.getElementById("orderId").value.trim(),
        customerId: document.getElementById("customerSelect").value,
        products: cartList,
        subtotal: Number(document.getElementById("subtotal").textContent),
        tax: Number(document.getElementById("tax").textContent),
        finalBill: Number(document.getElementById("finalBill").textContent)
    };

    if (!order.id || !order.customerId || cartList.length === 0){
        alert("Complete the order details!");
        return;
    }

    if (placeOrderList.some(o => o.id === order.id)){
        alert("Order ID already exists!");
        return;
    }

    cartList.forEach(item => {
        let product = productList.find(p => String(p.id) === String(item.id));
        product.stock -= item.quantity;
    });

    placeOrderList.push(order);

    localStorage.setItem("placeOrders", JSON.stringify(placeOrderList));
    localStorage.setItem("products", JSON.stringify(productList));

    cartList = [];

    document.getElementById("orderId").value = "";
    document.getElementById("customerSelect").value = "";

    clearOrderFields();
    displayCart();

    alert("Order placed successfully!");
}

loadCustomers();
loadProducts();