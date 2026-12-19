let customerList = JSON.parse(localStorage.getItem("customer"))|| []

function saveCustomer(){
    let customer = {
        id:document.getElementById("customerId").value,
        name:document.getElementById("customerName").value,
        number:document.getElementById("customerPhone").value,
        address: document.getElementById("customerAddress").value
    }
  
    customerList.push(customer)
    localStorage.setItem("customer",JSON.stringify(customerList))
    clearCustomer()
  

}

function clearCustomer(){
    document.getElementById("customerId").value =" "
    document.getElementById("customerName").value =""
    document.getElementById("customerPhone").value=""
    document.getElementById("customerAddress").value=""
}

function displayCustomers(){
    let tbody = ""
    
        customerList.forEach(customer =>{
        tbody +=`
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.number}</td>
            <td>${customer.address}</td>
        </tr>
        `
    });
    document.getElementById("customerTable").innerHTML = tbody

}
 displayCustomers()

function searchCustomer(){
    let id = document.getElementById ("customerId").value;
    let customer = customerList.find(c => c.id === id)
    if (customer){
    document.getElementById("customerName").value = customer.name;
    document.getElementById("customerPhone").value = customer.number;
    document.getElementById("customerAddress").value = customer.address;
    }else{
        alert("Customer cannot find!")
    }
}


function updateCustomer(){
    let id = document.getElementById("customerId").value;
    let customer = customerList.find (c => c.id === id)

    if (customer){

     customer.id =document.getElementById("customerId").value ,
      customer.name =document.getElementById("customerName").value ,
    customer.number=document.getElementById("customerPhone").value ,
     customer.address=document.getElementById("customerAddress").value ,

     localStorage.setItem("customer",JSON.stringify(customerList))
     displayCustomers()
     alert("Customer updated successfully!");
     clearCustomer()
    }else{
        alert("customer not found")
    }
}

function deleteCustomer(){
    let id = document.getElementById ("customerId").value;
    let index = customerList.findIndex (c => c.id === id)
     if (index !== -1){
        customerList.splice(index,1)
       localStorage.setItem("customer",JSON.stringify(customerList))
      displayCustomers()
     clearCustomer()
    }else{
        alert ("customer not found!")
    }
}
