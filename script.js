let cart = [];
let total = 0;
let user = "";

/* Page Switch */
function showPage(page){

    let pages = document.querySelectorAll(".page");

    pages.forEach(p=>{
        p.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");
}

 window.onload = function(){

    // Load user
    let savedUser = localStorage.getItem("user");

    if(savedUser && document.getElementById("navUser")){

        user = savedUser;

        document.getElementById("navUser").innerHTML = user;
        document.getElementById("profileNav").style.display = "flex";
        document.getElementById("loginBtn").style.display = "none";
    }

    // Load cart if on cart page
    if(document.getElementById("cartTable")){
        updateCart();
    }
}

/* Login */
function login(){

    let name = document.getElementById("username").value;

    if(name == ""){
        let msg = document.getElementById("loginMsg");
        msg.style.color = "red";
        msg.innerHTML = "❌ Please enter username";
        return;
    }

    // Save user
    localStorage.setItem("user", name);

    // Show success message
    let msg = document.getElementById("loginMsg");
    msg.style.color = "green";
    msg.innerHTML = "✅ Login Successful! Redirecting...";

    // Redirect after 1.5 seconds
    setTimeout(function(){
        window.location.href = "index.html";
    }, 1500);
}


/* Logout */
function logout(){

    user = "";

    localStorage.removeItem("user");

    document.getElementById("profileNav").style.display = "none";
    document.getElementById("loginBtn").style.display = "inline";

    document.getElementById("dropdown").style.display = "none";

    window.location.href = "login.html";
}

/* Dropdown */
function toggleDropdown(){

    let drop = document.getElementById("dropdown");

    drop.style.display =
    (drop.style.display == "block") ? "none" : "block";
}

function addCart(item, price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let found = cart.find(c => c.item === item);

    if(found){
        found.qty++;
        found.price += price;
    }
    else{
        cart.push({item, price, qty:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(item + " added to cart!");
}


/* Update Cart */
function updateCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let table = document.getElementById("cartTable");
    if(!table) return;

    let total = 0;

    table.innerHTML = "";

    cart.forEach((c,index)=>{

        total += c.price;

        table.innerHTML += `
        <tr>
        <td>${c.item} (x${c.qty})</td>
        <td>₹${c.price}</td>
        <td>
        <button onclick="removeItem(${index})">❌</button>
        </td>
        </tr>
        `;
    });

    document.getElementById("total").innerHTML = total;
}


/* Remove Item */
function removeItem(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();
}


/* Confirm Order */
function confirmOrder(){

    let name = document.getElementById("custName").value;
    let phone = document.getElementById("custPhone").value;
    let address = document.getElementById("custAddress").value;

    let user = localStorage.getItem("user");

    // Check login
    if(!user){
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    // Get cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check cart
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    // Check details
    if(name === "" || phone === "" || address === ""){
        alert("Please fill all details!");
        return;
    }

    // Show success message
    let msg = document.getElementById("orderMsg");
    msg.style.color = "green";
    msg.innerHTML = "🎉 Order Confirmed! Your order has been placed successfully.";

    // ✅ CLEAR CART COMPLETELY
    localStorage.removeItem("cart");
}
