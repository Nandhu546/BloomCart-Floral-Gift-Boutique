
const CART_KEY = "bloomcart-cart";

function getCart() {

    return JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
    );

}

function saveCart(cart) {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

    updateCartCount();

    renderCart();

}

function updateCartCount() {

    const count = getCart().reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.querySelectorAll("#cartCount")
        .forEach(element => {
            element.textContent = count;
        });

}

function addToCart(id) {

    const cart = getCart();

    const item = cart.find(
        product => product.id === id
    );

    if (item) {

        item.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart(cart);

    alert("Product added to cart!");

}

function displayProducts(elementId, list) {

    const container = document.getElementById(elementId);

    if (!container) return;

    container.innerHTML = list.map(product => `

        <div class="product-card">

            <img src="${product.image}"
                 alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p>Rating: ${product.rating}</p>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>

    `).join("");

}

function renderCart() {

    const container = document.getElementById("cartItems");

    if (!container) return;

    const cart = getCart();

    let total = 0;

    if (cart.length === 0) {

        container.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        container.innerHTML = cart.map(item => {

            const product = products.find(
                p => p.id === item.id
            );

            if (!product) return "";

            const amount = product.price * item.quantity;

            total += amount;

            return `

                <div class="cart-item">

                    <h3>${product.name}</h3>

                    <p>₹${product.price}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <button onclick="removeProduct(${item.id})">
                        Remove
                    </button>

                </div>

            `;

        }).join("");

    }

    document.getElementById("cartSubtotal").textContent =
        "₹" + total;

    document.getElementById("cartTotal").textContent =
        "₹" + total;

}

function changeQuantity(id, amount) {

    const cart = getCart();

    const item = cart.find(
        product => product.id === id
    );

    if (item) {

        item.quantity += amount;

    }

    saveCart(
        cart.filter(product => product.quantity > 0)
    );

}

function removeProduct(id) {

    const cart = getCart().filter(
        product => product.id !== id
    );

    saveCart(cart);

}

document.addEventListener("DOMContentLoaded", function () {

    updateCartCount();

    displayProducts(
        "featuredProducts",
        products.slice(0, 4)
    );

    displayProducts(
        "shopProducts",
        products
    );

    renderCart();

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("open");

        });

    }

    const searchForm = document.getElementById("searchForm");

    if (searchForm) {

        searchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const query = document
                .getElementById("searchInput")
                .value;

            window.location.href =
                "shop.html?search=" +
                encodeURIComponent(query);

        });

    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            document.getElementById("formNote").textContent =
                "Thank you! Your message has been received.";

            contactForm.reset();

        });

    }

    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {

        checkoutButton.addEventListener("click", function () {

            alert("Demo checkout. Payment is not connected.");

        });

    }

});
