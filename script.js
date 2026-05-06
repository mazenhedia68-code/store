let products = JSON.parse(localStorage.getItem("products")) || [
  {id:1, name:"T-Shirt", price:20},
  {id:2, name:"Jacket", price:50}
];

// AUTH
function register(){
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  localStorage.setItem("user", JSON.stringify({email, pass}));
  alert("Registered!");
  window.location="login.html";
}

function login(){
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if(user && user.email == email && user.pass == pass){
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", email);
    window.location="index.html";
  }else{
    alert("Wrong Data");
  }
}

function logout(){
  localStorage.clear();
  window.location="login.html";
}

//function checkAuth(){
 // if(!localStorage.getItem("loggedIn")){
  //  window.location="login.html";
 // }
//}
function checkAuth(){
  let page = window.location.pathname;

  if(page.includes("login.html") || page.includes("register.html")){
    return;
  }

  if(!localStorage.getItem("loggedIn")){
    window.location="login.html";
  }
}

function showUser(){
  let el = document.getElementById("userName");
  if(el){
    el.innerText = "Welcome " + localStorage.getItem("currentUser");
  }
}

// CART
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = products.find(p => p.id == id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added!");
}

function loadCart(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let table = document.getElementById("cartTable");
  let total = 0;

  table.innerHTML = `
    <tr><th>Name</th><th>Price</th><th>Action</th></tr>
  `;

  cart.forEach((item,i)=>{
    total += item.price;

    table.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td><button onclick="removeItem(${i})">Delete</button></td>
      </tr>
    `;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

function removeItem(i){
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(i,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// ADMIN
function loadProducts(){
  let table = document.getElementById("productTable");

  products.forEach((p,i)=>{
    table.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>$${p.price}</td>
        <td><button onclick="deleteProduct(${i})">Delete</button></td>
      </tr>
    `;
  });
}

function addProduct(){
  let name = document.getElementById("pname").value;
  let price = document.getElementById("pprice").value;

  products.push({id:Date.now(), name, price:parseInt(price)});
  localStorage.setItem("products", JSON.stringify(products));
  location.reload();
}

function deleteProduct(i){
  products.splice(i,1);
  localStorage.setItem("products", JSON.stringify(products));
  location.reload();
}