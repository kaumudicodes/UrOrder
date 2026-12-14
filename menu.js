
// All restaurant food items and prices

let restaurants = {

    "Jewel of Nizam": [
        ["Kacchi Dum Biryani (Mutton)", "₹600"],
        ["Tandoori Lobster", "₹1,200"],
        ["Boti Kebab", "₹525"],
        ["Anokhi Kheer (Onion Kheer)", "₹300"],
        ["Shakhora Phirni", "₹300"],
        ["Kaddu Ka Halwa", "₹300"],
        ["A La Carte Non-Veg Platter (with Prawns)", "₹1,500"],
        ["A La Carte Non-Veg Platter", "₹1,250"],
        ["Dast-e-Sagar Mahal Set Menu (Veg)", "₹1,800 - ₹4,000"],
        ["Dast-e-Sagar Mahal Set Menu (Non-Veg)", "₹2,200 - ₹4,800"]
    ],

    "Bawarchi Restaurant": [
        ["Mutton Biryani", "₹310"],
        ["Chicken Biryani", "₹270"],
        ["Mini Mutton Biryani", "₹190"],
        ["Veg Family Pack Biryani", "₹240"],
        ["Egg Biryani", "₹139"],
        ["Broasted Chicken (2 Pcs)", "₹200"],
        ["Loose Prawns", "₹340"],
        ["Chicken Garlic Kebab", "₹240"],
        ["Paneer Tikka", "₹180"],
        ["Biryani Rice", "₹90"]
    ],

    "Hotel Shadab": [
        ["Mutton Dum Biryani", "₹330"],
        ["Chicken Dum Biryani", "₹290"],
        ["Special Chicken Biryani", "₹405"],
        ["Chicken 65", "₹280 - ₹390"],
        ["Tala Hua Gurda", "₹209"],
        ["Chicken Malai Kebab (6 Pcs)", "₹349"],
        ["Chicken Garlic Kebab (6 Pcs)", "₹349"],
        ["Paneer Tikka Kebab (6 Pcs)", "₹324"],
        ["Mutton Haleem (Seasonal)", "₹180"],
        ["Qubani Ka Meetha", "₹35 - ₹119"]
    ],

    "Cafe Bahar": [
        ["Double Fish Single Biryani", "₹506"],
        ["Chicken Biryani (Regular)", "₹192 - ₹250"],
        ["Egg Biryani", "₹150"],
        ["Biryani Rice", "₹138"],
        ["Boneless Chicken 65", "₹170"],
        ["Chicken Kalmi Kabab", "₹192"],
        ["Mutton Keema Masala", "₹193"],
        ["Dal Fry", "₹139"],
        ["Chicken Fried Rice", "₹158"],
        ["Veg Fried Rice", "₹129"]
    ],

    "Tansen": [
        ["Burra Kebab (Lamb Chops)", "₹1,399"],
        ["Mustard Prawns", "₹1,099"],
        ["Achari Machli Tikka", "₹949"],
        ["Bhatti Ka Murgh", "₹749"],
        ["Delhi Style Butter Chicken", "₹749"],
        ["Dal Tansen Sunehri", "₹799"],
        ["Paneer Khatta Pyaaz", "₹799"],
        ["Hyderabadi Marag", "₹549"],
        ["Wild Mushroom & Truffle Oil Kulcha", "₹449"],
        ["Signature Jalebi Platter", "₹550"]
    ],

    "The Spicy Venue": [
        ["MLA Potlam Biryani", "₹600"],
        ["Chicken Fry Pulao", "₹500"],
        ["Mutton Kheema Balls", "₹640"],
        ["Fried Quails", "₹540"],
        ["Murg Malai Kebab", "₹510"],
        ["Chicken Chilly (Wet)", "₹500"],
        ["Garlic Baby Corn (Dry)", "₹440"],
        ["Mushroom Manchurian (Wet)", "₹440"],
        ["Appam with Coconut Milk", "₹140"],
        ["Apricot Delight", "₹225"]
    ],

    "Pista House": [
        ["Zafrani Prawns Biryani (Serves 2)", "₹649"],
        ["Zafrani Tangdi Kebab Biryani (Serves 2)", "₹649"],
        ["Zafrani Fish Biryani (Serves 2)", "₹599"],
        ["Zafrani Mutton Fry Piece Biryani (Serves 2)", "₹589"],
        ["Zafrani Chicken Fried Piece Biryani (Serves 2)", "₹519"],
        ["Zafrani Chicken Dum Biryani (Single)", "₹290"],
        ["Zafrani Veg Manchurian Biryani (Serves 2)", "₹419"],
        ["Zafrani Egg Biryani (Serves 2)", "₹399"],
        ["Zafrani Veg Dum Biryani (Serves 1)", "₹279"],
        ["Mini Dum Chicken Biryani", "₹140"]
    ],

    "Exotica": [
        ["Karara Palak Chaat", "₹595"],
        ["Paneer Tikka Peshawari", "₹625"],
        ["Dahi Ke Kebab", "₹625"],
        ["Malai Broccoli", "₹625"],
        ["Khumb Exotica", "₹625"],
        ["Aloo Ghugni Chaat", "₹625"],
        ["Hara Bhara Kebab", "₹595"],
        ["Banarasi Puri", "₹495"],
        ["Moong Dal Halwa", "₹325"],
        ["Kala Khatta (Mocktail)", "₹275"]
    ],

    "Bidri": [
        ["Noor-e-Nihari", "₹1,599"],
        ["Shaan-e-Haleem", "₹1,099"],
        ["Malaidar Mahi Tikka", "₹1,049"],
        ["Bemisal Pathar Gosht", "₹979"],
        ["Patiala Shahi Chicken", "₹959"],
        ["Bhatti Ka Murgh", "₹879"],
        ["Dal Bidri", "₹750"],
        ["Gilafi Dahi Kebab", "₹719"],
        ["Dal Aap Ki Pasand", "₹700"],
        ["Bidri Riyasati Set Menu (Non-Veg)", "₹2,500"]
    ],

    "Gufaa Ohri's": [
        ["Jhinga Tawa Biryani", "₹699"],
        ["Zafrani Gosht Dum Biryani", "₹559"],
        ["Murg Tikka Biryani", "₹529"],
        ["Murgh Dum Biryani", "₹509"],
        ["Tarkari Kesari Biryani", "₹399"],
        ["Mutton Seekh Kebab", "₹629"],
        ["Tala Hua Gosht", "₹600"],
        ["Murgh Malai Kebab", "₹529"],
        ["Tandoori Broccoli", "₹400"],
        ["Makai Chatpata", "₹359"]
    ],

    "Paradise Restaurant": [
        ["Special Supreme Mutton Biryani (Serves 4-5)", "₹1,459"],
        ["Special Supreme Chicken Biryani (Serves 4-5)", "₹1,235"],
        ["Special Biryani (Chicken & Lamb, Serves 3-4)", "₹1,149"],
        ["Nizami Mutton Dum Biryani (Serves 1-2)", "₹509"],
        ["Nizami Chicken Dum Biryani (Serves 1-2)", "₹435"],
        ["Mutton Biryani (Regular)", "₹369"],
        ["Chicken Biryani (Regular)", "₹335"],
        ["Double Masala Single Mutton Biryani", "₹325"],
        ["Extra Plain Rice (200g)", "₹45"]
    ],

    "Chutneys": [
        ["Paper Dosa", "₹430"],
        ["70 MM Dosa", "₹415"],
        ["Butter Masala Dosa", "₹270"],
        ["Onion Masala Rava Dosa", "₹270"],
        ["Poori (3 Pcs)", "₹190 - ₹235"],
        ["Rava Dosa", "₹190 - ₹235"],
        ["Masala Dosa", "₹180 - ₹215"],
        ["Onion Dosa", "₹180 - ₹215"],
        ["Upma", "₹145"],
        ["Idli", "₹125"]
    ]

};


// Get the restaurant name from the URL

let url = new URLSearchParams(window.location.search);

let restaurantName = url.get("restaurant");


// Display restaurant name

document.getElementById("restaurantName").innerText = restaurantName || "Choose a restaurant";


// Get the menu of the selected restaurant

let foodItems = restaurants[restaurantName];

let menu = document.getElementById("menuItems");


// Keep menu selections available on the cart page.

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    let count = cartItems.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cartCount").innerText = count;
}


// Display all food items

if (foodItems) {

    for (let i = 0; i < foodItems.length; i++) {

        menu.innerHTML += `
            <div class="card">

                <h3>${foodItems[i][0]}</h3>

                <p>${foodItems[i][1]}</p>

                <button onclick="addToCart(${i})">
                    Add to Cart
                </button>

            </div>
        `;
    }

}
else {
    menu.innerHTML = restaurantName
        ? "<h2>Restaurant menu not found!</h2>"
        : '<h2><a href="restaurants.html">Choose a restaurant</a></h2>';
}


// Add or increment an item in the saved cart.

function addToCart(itemIndex) {
    let [name, price] = foodItems[itemIndex];
    let existingItem = cartItems.find((item) =>
        item.name === name && item.restaurant === restaurantName
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({ name, price, quantity: 1, restaurant: restaurantName });
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    updateCartCount();
}

updateCartCount();
