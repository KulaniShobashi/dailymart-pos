let productList = JSON.parse(localStorage.getItem("products")) || [];

function displayProducts(){
    let tbody =""
    productList.forEach((product,index) => {
        tbody += `
     <tr>
            <td>${product.id}</td>
            <td>${product.thumbnail ? `<img src="${product.thumbnail}" alt="Product">` : "No Image"}</td>
            <td>${product.title}</td>
            <td>${product.price}</td>
            <td>${product.stock}</td>
        </tr>
    `
    });
    document.getElementById("productTable").innerHTML = tbody
}
if (localStorage.getItem("products")=== null){

fetch("https://dummyjson.com/products/category/groceries")
    .then(res => res.json())
    .then(data => {
        productList = data.products
        localStorage.setItem("products",JSON.stringify(productList))
        displayProducts()
    })
}else{
    displayProducts()
}

function saveProduct(){
    let product = {
        id: document.getElementById("productId").value,
        title: document.getElementById("productName").value,
        price:document.getElementById("productPrice").value,
        stock: document.getElementById("productQuantity").value,
        thumbnail: ""


    }
    productList.push(product);
    localStorage.setItem("products",JSON.stringify(productList))
    clearProduct()
}

function clearProduct(){
    document.getElementById("productId").value =" "
    document.getElementById("productName").value =""
    document.getElementById("productPrice").value=""
    document.getElementById("productQuantity").value=""
}

function searchProduct(){
    let id = document.getElementById("productId").value;
    let product = productList.find(p => String(p.id) === id);

    if (product){
        document.getElementById("productName").value = product.title;
        document.getElementById("productPrice").value = product.price;
        document.getElementById("productQuantity").value = product.stock;
    }else{
        alert("Product not found!");
    }
}
function updateProduct(){
    let id = document.getElementById ("productId").value;
    let product = productList.find(p => p.id === id)
    if (product){
       product.id =  document.getElementById("productId").value,
       product.title =document.getElementById("productName").value,
       product.price =document.getElementById("productPrice").value,
       product.stock = document.getElementById("productQuantity").value,

       localStorage.setItem("products",JSON.stringify(productList))
        displayProducts()
        alert("Product updated successfully!")
        clearProduct()
    }else{
        alert("Product not found")
    }

}
function deleteProduct(){
    let id = document.getElementById("productId").value;
    let index = productList.findIndex(p => String(p.id) === id);

    if (index !== -1){
        productList.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(productList));
        displayProducts();
        clearProduct();
    }else{
        alert("Product not found!");
    }
}

