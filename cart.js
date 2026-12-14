
// Get cart items from localStorage

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];


// Display cart items

function displayCart() {

    let cart = document.getElementById("cartItems");

    let total = 0;

    cart.innerHTML = "";


    // Check whether cart is empty

    if (cartItems.length === 0) {

        cart.innerHTML = "<h3>Your cart is empty!</h3>";

        document.getElementById("totalAmount").innerText = 0;

        return;
    }


    // Display each item

    for (let i = 0; i < cartItems.length; i++) {

        let item = cartItems[i];

        // Get starting price (for items with price ranges)
        let price = parseInt(item.price.split("-")[0].replace(/[^\d]/g, ""));

        let itemTotal = price * item.quantity;

        total = total + itemTotal;


        cart.innerHTML += `

            <div class="item">

                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>

                    <p>Quantity: ${item.quantity}</p>
                </div>

                <div>

                    <button onclick="changeQuantity(${i}, 1)">+</button>

                    <button onclick="changeQuantity(${i}, -1)">-</button>

                    <button class="remove" onclick="removeItem(${i})">
                        Remove
                    </button>

                </div>

            </div>

        `;
    }


    // Display total amount

    document.getElementById("totalAmount").innerText = total;

}


// Increase or decrease quantity

function changeQuantity(index, change) {

    cartItems[index].quantity += change;

    if (cartItems[index].quantity <= 0) {

        cartItems.splice(index, 1);

    }

    localStorage.setItem("cart", JSON.stringify(cartItems));

    displayCart();

}


// Remove item

function removeItem(index) {

    cartItems.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cartItems));

    displayCart();

}


// Continue to the checkout page.

function placeOrder() {

    if (cartItems.length === 0) {

        alert("Your cart is empty!");

    }

    else {
        window.location.href = "payment.html";
    }

}


// Display cart when page opens

displayCart();
