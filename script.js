
let cart = [];

function renderCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;
    let totalQuantity = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    for (let i = 0; i < cart.length; i++) {

        let subtotal = cart[i].price * cart[i].quantity;

        total += subtotal;
        totalQuantity += cart[i].quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
            
                <img src="${cart[i].image}" alt="${cart[i].name}" class="cart-product-image">

                <h3>${cart[i].name}</h3>

                <p>Price: ₹${cart[i].price}</p>

                <p>Quantity: ${cart[i].quantity}</p>

                <p>Subtotal: ₹${subtotal}</p>

                <button onclick="removeFromCart(${i})">
                    Remove
                </button>

            </div>
        `;
    }

    document.getElementById("cart-count").innerText = totalQuantity;

    document.getElementById("cart-total").innerText =
        "Total: ₹" + total;
}

function removeFromCart(index) {

    cart.splice(index, 1);
    renderCart();
}


let selectedCategory = "All";
let searchText = "";

function applyFilters() {
    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {
        let productName = product.getAttribute("data-name").toLowerCase();
        let productCategory = product.getAttribute("data-category");

        let matchesCategory =
            selectedCategory === "All" ||
            productCategory === selectedCategory;

        let matchesSearch = productName.includes(searchText);

        if (matchesCategory && matchesSearch) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

function searchProducts() {
    searchText = document.getElementById("search-input").value.toLowerCase();
    applyFilters();
}

function filterCategory(category) {
    selectedCategory = category;
    applyFilters();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        let total = 0;

        for (let i = 0; i < cart.length; i++) {
            total += cart[i].price;
        }

        alert("Order placed successfully! Total: ₹" + total);
    }
}

function showProductDetails(name, price, description, image) {

    document.getElementById("detail-name").innerText = name;

    document.getElementById("detail-price").innerText =
        "Price: ₹" + price;

    document.getElementById("detail-description").innerText =
        description;

    document.getElementById("detail-image").src = image;

    document.getElementById("product-details").style.display = "block";

    document.getElementById("product-details").scrollIntoView();
}

function hideProductDetails() {

    document.getElementById("product-details").style.display = "none";
}

function clearCart() {

    cart = [];

    renderCart();

    alert("Shopping cart cleared!");

}

function addToCart(name, price, quantity, image) {

    quantity = Number(quantity);

    if (quantity < 1 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity!");
        return;
    }

    let existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: quantity,
            image: image
        });
    }

    renderCart();

    alert(name + " added to cart!");
}