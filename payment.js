
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

// Calculate total amount
let total = 0;

for (let i = 0; i < cartItems.length; i++) {
    let price = parseInt(
        cartItems[i].price.split("-")[0].replace(/[^\d]/g, "")
    );

    total = total + price * cartItems[i].quantity;
}

document.getElementById("totalAmount").innerText = total;


// Show or hide UPI input
let paymentOptions = document.getElementsByName("payment");

for (let i = 0; i < paymentOptions.length; i++) {
    paymentOptions[i].addEventListener("change", function() {

        if (document.getElementById("upi").checked) {
            document.getElementById("upiDetails").style.display = "block";
        } else {
            document.getElementById("upiDetails").style.display = "none";
        }

    });
}


// Place order
function placeOrder() {

    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "restaurants.html";
        return;
    }

    let paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    if (paymentMethod === "UPI") {

        let upiId = document.getElementById("upiId").value;

        if (upiId.trim() === "") {
            alert("Please enter your UPI ID!");
            return;
        }

        if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/.test(upiId.trim())) {
            alert("Please enter a valid UPI ID!");
            return;
        }
    }

    document.getElementById("message").innerHTML =
        "🎉 Order Placed Successfully!<br>" +
        "Payment Method: " + paymentMethod +
        "<br>Total Amount: ₹" + total;

    localStorage.removeItem("cart");

    document.querySelector("button").disabled = true;
    document.querySelector("button").innerText = "Order Confirmed!";
}
