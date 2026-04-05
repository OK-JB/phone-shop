const products = [
    { id: 1, name: "iPhone 14", price: 1000, img: "https://viostore.vn/wp-content/uploads/2022/11/iPhone_14_128GB_Starlight-510x510.jpg" },
    { id: 2, name: "Samsung S23", price: 900, img: "https://viostore.vn/wp-content/uploads/2024/05/4-2-510x510.png" },
    { id: 3, name: "Xiaomi 13", price: 700, img: "https://viostore.vn/wp-content/uploads/2025/05/217-510x510.png" }
];

// DISPLAY PRODUCTS
if (document.getElementById("productList")) {
    let html = "";
    products.forEach(p => {
        html += `
        <div class="col-md-4">
            <div class="card p-3">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <p>$${p.price}</p>
                <button onclick="addToCart(${p.id})" class="btn btn-primary">Add</button>
            </div>
        </div>`;
    });
    document.getElementById("productList").innerHTML = html;
}

// ADD TO CART
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(products.find(p => p.id === id));
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

// REGISTER
function register() {
    let user = {
        username: document.getElementById("user").value,
        password: document.getElementById("pass").value
    };

    if (user.username === "" || user.password === "") {
        alert("Fill all fields!");
        return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registered!");
}

// LOGIN
function login() {
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No account found!");
        return;
    }

    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === user.username && p === user.password) {
        localStorage.setItem("login", "true");
        alert("Login success");
        window.location = "profile.html";
    } else {
        alert("Wrong account!");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("login");
    localStorage.removeItem("cart");
    localStorage.removeItem("orders");

    alert("Logged out!");
    window.location.href = "index.html";
}

// SHOW/HIDE LOGIN UI
document.addEventListener("DOMContentLoaded", function () {
    let isLogin = localStorage.getItem("login");

    let loginBtn = document.getElementById("loginLink");
    let registerBtn = document.getElementById("registerLink");
    let logoutBtn = document.getElementById("logoutLink");

    if (loginBtn) loginBtn.style.display = "none";
    if (registerBtn) registerBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";

    if (isLogin === "true") {
        if (logoutBtn) logoutBtn.style.display = "block";
    } else {
        if (loginBtn) loginBtn.style.display = "block";
        if (registerBtn) registerBtn.style.display = "block";
    }
});
