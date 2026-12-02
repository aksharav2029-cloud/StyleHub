
let cart = [];
let total = 0;

// Add product to cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total += price;

    document.getElementById("cart-count").innerText = cart.length;

    alert(name + " added to your cart!");
}

// Display cart
function showCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "YOUR SHOPPING CART\n\n";

    cart.forEach(function(item, index) {
        message += (index + 1) + ". " + item.name +
                   " - ₹" + item.price + "\n";
    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been received.");

    document.getElementById("contactForm").reset();
});
