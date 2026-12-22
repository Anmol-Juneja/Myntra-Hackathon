const products = [
    {
        name: "Classic White Shirt",
        category: "Men",
        price: 899,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        name: "Casual Denim Jacket",
        category: "Men",
        price: 1499,
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500"
    },
    {
        name: "Women Summer Dress",
        category: "Women",
        price: 1299,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"
    },
    {
        name: "Classic Sneakers",
        category: "Footwear",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <h4>₹${product.price}</h4>
                <button onclick="addToBag('${product.name}')">
                    Add to Bag
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

function addToBag(name) {
    alert(name + " added to your bag!");
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("searchInput").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

displayProducts(products);
function filterCategory(category) {
    const filteredProducts = products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
function calculateOutfit() {
    const top = Number(document.getElementById("topSelect").value);
    const bottom = Number(document.getElementById("bottomSelect").value);
    const shoes = Number(document.getElementById("shoesSelect").value);

    const total = top + bottom + shoes;

    document.getElementById("outfitPrice").textContent = "₹" + total;
}

function addOutfitToBag() {
    const top = Number(document.getElementById("topSelect").value);
    const bottom = Number(document.getElementById("bottomSelect").value);
    const shoes = Number(document.getElementById("shoesSelect").value);

    if (top === 0 || bottom === 0 || shoes === 0) {
        alert("Please select Top, Bottom and Shoes first!");
        return;
    }

    alert("Complete outfit added! Total: ₹" + (top + bottom + shoes));
}
function recommendSize() {
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const fit = document.getElementById("fitPreference").value;

    const result = document.getElementById("sizeResult");

    if (height < 100 || height > 230 ||
        weight < 20 || weight > 250 ||
        !height || !weight) {
        result.textContent = "Please enter valid details.";
        return;
    }

    // Demo recommendation only.
    // Real sizing needs brand-specific measurements.
    let size = "M";

    if (weight / ((height / 100) ** 2) < 20) {
        size = "S";
    } else if (weight / ((height / 100) ** 2) >= 27) {
        size = "XL";
    } else if (weight / ((height / 100) ** 2) >= 23) {
        size = "L";
    }

    if (fit === "slim" && size !== "S") {
        size = size === "XL" ? "L" : "M";
    }

    if (fit === "relaxed" && size !== "XL") {
        size = size === "S" ? "M" : "L";
    }

    result.textContent =
        "Suggested starting size: " + size +
        " | Please check the brand size chart for accuracy.";
}
let cart = [];

function addToBag(name) {
    const product = products.find(item => item.name === name);

    if (!product) return;

    cart.push(product);
    updateCart();

    alert(name + " added to your bag!");
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("cartCount").textContent = cart.length;
    document.getElementById("cartTotal").textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    alert("Demo checkout successful! Total: ₹" +
        cart.reduce((sum, item) => sum + item.price, 0));
}
let feedbackList = [];

function submitFeedback() {
    const product = document.getElementById("feedbackProduct").value.trim();
    const rating = document.getElementById("fitRating").value;
    const message = document.getElementById("feedbackText").value.trim();

    if (!product || !message) {
        alert("Please fill all feedback fields!");
        return;
    }

    feedbackList.push({
        product: product,
        rating: rating,
        message: message
    });

    document.getElementById("feedbackResult").textContent =
        "Thank you! Your feedback has been submitted.";

    document.getElementById("feedbackProduct").value = "";
    document.getElementById("feedbackText").value = "";

    updateDashboard();
}
function updateDashboard() {
    document.getElementById("totalProducts").textContent = products.length;
    document.getElementById("dashboardCart").textContent = cart.length;
    document.getElementById("totalFeedback").textContent = feedbackList.length;
}

updateDashboard();