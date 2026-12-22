// ==========================================
// 1. PRODUCTS
// ==========================================

const products = [
    {
        id: 5,
        name: "Kids Printed T-Shirt",
        category: "Kids",
        price: 499,
        occasion: "Casual",
        sizes: ["S", "M", "L"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRawAULDtQ5ziHSpsZ3snU_X8fF1jjSAM5oTtftJydwkQ&s=10"
    },
    {
        id: 6,
        name: "Kids Casual Outfit",
        category: "Kids",
        price: 899,
        occasion: "Casual",
        sizes: ["S", "M", "L", "XL"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XLyXxn7f9tke2hlkj2JyQnVM7BcaL0ENrZhn8tdWUw&s=10"
    },
    {
        id: 7,
        name: "Kids Sneakers",
        category: "Kids",
        price: 799,
        occasion: "Casual",
        sizes: ["S", "M", "L"],
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQnKwodZZAR5cAA4x8EvvQ9sxjo5sUQpW341Q62fVoSIxBbVI-mcvTt0PGvmjxrXWpX2VcyczMw5B_ruYCHFakt9NWf2vfQbWgOMaCSKwZZysi9oFgnR6NDQg"
    },
    {
        id: 1,
        name: "Classic White Shirt",
        category: "Men",
        price: 899,
        occasion: "Office",
        sizes: ["S", "M", "L", "XL"],
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSvQTCBaNh-u5WKsUKX_ylZXFC56DTjjMxKbc9M531LFjZGYm0MTr1M4-bLrZmny7C70DYeKBUwg_U0J8TXpom8BPQ5DqnFbZAh8H_ieOAz7iyZQG-dwmftag"
    },
    {
        id: 2,
        name: "Casual Denim Jacket",
        category: "Men",
        price: 1499,
        occasion: "Casual",
        sizes: ["M", "L", "XL"],
        image: "https://elvdenim.com/cdn/shop/files/classic-denim-jacket-denim-mid-blue-745985.jpg?v=1722884675"
    },
    {
        id: 3,
        name: "Women Summer Dress",
        category: "Women",
        price: 1299,
        occasion: "Party",
        sizes: ["S", "M", "L", "XL"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa-9AC33lldmwjQawZo6us1WrQNfBfXWlhBIXc2p3_CA&s=10"
    },
    {
        id: 4,
        name: "Classic Sneakers",
        category: "Footwear",
        price: 1999,
        occasion: "Casual",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/399781/01/sv01/fnd/IND/fmt/png/Suede-Classic-Sneakers"
    }
];

// ==========================================
// 2. GLOBAL VARIABLES
// ==========================================

let cart = [];

let orderHistory =
    JSON.parse(localStorage.getItem("stylemateOrders")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("stylemateWishlist")) || [];

let feedbackList =
    JSON.parse(localStorage.getItem("stylemateFeedback")) || [];

const productGrid = document.getElementById("productGrid");


// ==========================================
// 3. DISPLAY PRODUCTS
// ==========================================

function displayProducts(items) {

    if (!productGrid) return;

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

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

                <button onclick="toggleWishlist(${product.id})">
                    ❤️ Wishlist
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

displayProducts(products);
function loadSharedOutfit() {

    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get("outfit");

    if (!sharedData) return;

    try {
        const outfit = JSON.parse(atob(sharedData));

        document.getElementById("topSelect").value = outfit.top;
        document.getElementById("bottomSelect").value = outfit.bottom;
        document.getElementById("shoesSelect").value = outfit.shoes;

        calculateOutfit();

        alert("Shared outfit loaded successfully!");

    } catch (error) {
        alert("Invalid outfit link!");
    }
}

loadSharedOutfit();
function applyFilters() {

    const occasion = document.getElementById("occasionFilter").value;
    const budget = document.getElementById("budgetFilter").value;
    const size = document.getElementById("sizeFilter").value;

    let filteredProducts = products.filter(product => {

        const matchOccasion =
            !occasion || product.occasion === occasion;

        const matchBudget =
            !budget || product.price <= Number(budget);

        const matchSize =
            !size || product.sizes.includes(size);

        return matchOccasion && matchBudget && matchSize;
    });
const sortValue = document.getElementById("sortProducts").value;

if (sortValue === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
} else if (sortValue === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
}
    displayProducts(filteredProducts);
}

// ==========================================
// 4. SEARCH PRODUCTS
// ==========================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

        displayProducts(filteredProducts);
    });
}


// ==========================================
// 5. CATEGORY FILTER
// ==========================================

function filterCategory(category) {

    const filteredProducts = products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
    });
}

function scrollToProducts() {

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 6. OUTFIT BUILDER
// ==========================================

function calculateOutfit() {

    const top = document.getElementById("topSelect");
    const bottom = document.getElementById("bottomSelect");
    const shoes = document.getElementById("shoesSelect");

    const topPrice = Number(top.value);
    const bottomPrice = Number(bottom.value);
    const shoesPrice = Number(shoes.value);

    const total = topPrice + bottomPrice + shoesPrice;

    document.getElementById("outfitPrice").textContent = "₹" + total;
}

function addOutfitToBag() {

    const top = document.getElementById("topSelect");
    const bottom = document.getElementById("bottomSelect");
    const shoes = document.getElementById("shoesSelect");

    const topPrice = Number(top.value);
    const bottomPrice = Number(bottom.value);
    const shoesPrice = Number(shoes.value);

    if (!topPrice || !bottomPrice || !shoesPrice) {
        alert("Please select all three outfit items!");
        return;
    }

    const outfit = {
        name: "Complete Custom Outfit",
        price: topPrice + bottomPrice + shoesPrice,
        quantity: 1
    };

    cart.push(outfit);

    updateCart();
    updateDashboard();

    alert("Complete outfit added to your bag!");
}
function saveOutfit() {

    const top = document.getElementById("topSelect");
    const bottom = document.getElementById("bottomSelect");
    const shoes = document.getElementById("shoesSelect");

    if (!top.value || !bottom.value || !shoes.value) {
        alert("Please select all three outfit items!");
        return;
    }

    const savedOutfits = JSON.parse(
        localStorage.getItem("savedOutfits") || "[]"
    );

    const outfit = {
        top: top.options[top.selectedIndex].text,
        bottom: bottom.options[bottom.selectedIndex].text,
        shoes: shoes.options[shoes.selectedIndex].text,
        price: Number(top.value) + Number(bottom.value) + Number(shoes.value)
    };

    savedOutfits.push(outfit);

    localStorage.setItem("savedOutfits", JSON.stringify(savedOutfits));

    alert("Outfit saved to your profile!");
}
function displaySavedOutfits() {

    const container = document.getElementById("savedOutfitsList");

    if (!container) return;

    const savedOutfits = JSON.parse(
        localStorage.getItem("savedOutfits") || "[]"
    );

    if (savedOutfits.length === 0) {
        container.innerHTML = "<p>No saved outfits yet.</p>";
        return;
    }

    container.innerHTML = savedOutfits.map((outfit, index) => `
        <div class="saved-outfit-card">
            <h4>Outfit ${index + 1}</h4>
            <p>Top: ${outfit.top}</p>
            <p>Bottom: ${outfit.bottom}</p>
            <p>Shoes: ${outfit.shoes}</p>
            <h4>Total: ₹${outfit.price}</h4>
        </div>
    `).join("");
}
function shareOutfit() {

    const top = document.getElementById("topSelect");
    const bottom = document.getElementById("bottomSelect");
    const shoes = document.getElementById("shoesSelect");

    if (!top.value || !bottom.value || !shoes.value) {
        alert("Please select all three outfit items!");
        return;
    }

    const outfit = {
        top: top.value,
        bottom: bottom.value,
        shoes: shoes.value
    };

    const encodedOutfit = btoa(JSON.stringify(outfit));

    const shareLink =
        window.location.origin +
        window.location.pathname +
        "?outfit=" + encodedOutfit;

    navigator.clipboard.writeText(shareLink)
        .then(() => alert("Outfit link copied successfully!"))
        .catch(() => alert("Unable to copy link. Please try again."));
}

// ==========================================
// 7. SIZE ADVISOR
// ==========================================
function recommendSize() {

    const chest = Number(document.getElementById("chest").value);
    const waist = Number(document.getElementById("waist").value);
    const fit = document.getElementById("fitPreference").value;

    const result = document.getElementById("sizeResult");
    const confidence = document.getElementById("sizeConfidence");

    if (!chest || !waist || chest <= 0 || waist <= 0) {
        result.textContent = "Please enter valid chest and waist measurements.";
        confidence.textContent = "";
        return;
    }

    const sizeChart = [
        { size: "S", chestMin: 86, chestMax: 91, waistMin: 71, waistMax: 76 },
        { size: "M", chestMin: 92, chestMax: 97, waistMin: 77, waistMax: 82 },
        { size: "L", chestMin: 98, chestMax: 103, waistMin: 83, waistMax: 88 },
        { size: "XL", chestMin: 104, chestMax: 109, waistMin: 89, waistMax: 94 }
    ];

    const matchingSize = sizeChart.find(item =>
        chest >= item.chestMin &&
        chest <= item.chestMax &&
        waist >= item.waistMin &&
        waist <= item.waistMax
    );

    if (!matchingSize) {
        result.innerHTML = `
            <h3>No exact size-chart match found.</h3>
            <p>Please compare your measurements with the brand's size chart.</p>
        `;
        confidence.textContent = "";
        return;
    }

    const size = matchingSize.size;

    result.innerHTML = `
        <h3>Suggested Starting Size: ${size}</h3>
        <p>Fit Preference: ${fit}</p>
        <p>Both measurements match this demo size chart.</p>
        <p>Please verify the actual brand measurements.</p>
    `;

    confidence.innerHTML = `
        <h3>Fit Confidence: 100%</h3>
        <p>Chart Match Score: 2 out of 2 measurements.</p>
        <p>This is a demo chart-match score, not a guarantee of fit.</p>
    `;
}
// ==========================================
// 8. SHOPPING BAG
// ==========================================

function addToBag(name) {

    const product = products.find(item => item.name === name);

    if (!product) return;

    cart.push(product);

    updateCart();

    alert(name + " added to your bag!");
}

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    let total = 0;

    if (cartItems) {

        cartItems.innerHTML = "";

        cart.forEach((item, index) => {

            total += Number(item.price);

            cartItems.innerHTML += `
                <div class="cart-item">
                    <span>${item.name} - ₹${item.price}</span>

                    <button onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </div>
            `;
        });

    } else {
        total = cart.reduce(
            (sum, item) => sum + Number(item.price),
            0
        );
    }

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (cartTotal) {
        cartTotal.textContent = total;
    }
}

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
    updateDashboard();
}

function showCart() {

    document.getElementById("cartSection")?.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 9. CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    localStorage.setItem(
        "stylemateCheckoutCart",
        JSON.stringify(cart)
    );

    window.location.href = "checkout.html";
}

function closeCheckout() {

    window.location.href = "index.html";
}


// ==========================================
// 10. LOAD CHECKOUT SUMMARY
// ==========================================

function loadCheckoutPage() {

    const summary = document.getElementById("checkoutSummary");
    const totalElement = document.getElementById("checkoutTotal");

    if (!summary || !totalElement) return;

    const checkoutCart = JSON.parse(
        localStorage.getItem("stylemateCheckoutCart") || "[]"
    );

    if (checkoutCart.length === 0) {

        summary.innerHTML = "<p>Your shopping bag is empty!</p>";
        totalElement.textContent = "Total: ₹0";

        return;
    }

    summary.innerHTML = checkoutCart.map(item => `
        <div class="checkout-item">
            <h4>${item.name}</h4>
            <p>Price: ₹${item.price}</p>
            <p>Size: ${item.size || "Not selected"}</p>
        </div>
    `).join("");

    const total = checkoutCart.reduce(
        (sum, item) => sum + Number(item.price),
        0
    );

    totalElement.textContent = "Total: ₹" + total;
}


// ==========================================
// 11. PLACE ORDER
// ==========================================

function placeOrder() {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !phone || !address) {
        alert("Please fill all delivery details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    const checkoutCart = JSON.parse(
        localStorage.getItem("stylemateCheckoutCart") || "[]"
    );

    if (checkoutCart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    const total = checkoutCart.reduce(
        (sum, item) => sum + Number(item.price),
        0
    );

    const order = {
        customerName: name,
        phone: phone,
        address: address,
        items: checkoutCart,
        total: total,
        date: new Date().toLocaleString(),
        status: "Confirmed"
    };

    orderHistory.push(order);

    localStorage.setItem(
        "stylemateOrders",
        JSON.stringify(orderHistory)
    );

    localStorage.removeItem("stylemateCheckoutCart");

    document.getElementById("orderMessage").innerHTML = `
        <h2 style="color: green;">✓ Order Confirmed!</h2>
        <p>Thank you, ${name}!</p>
        <h3>Total Amount: ₹${total}</h3>

        <button onclick="window.location.href='index.html'">
            Continue Shopping
        </button>
    `;
}


// ==========================================
// 12. FEEDBACK
// ==========================================

function submitFeedback() {

    const product = document.getElementById("feedbackProduct").value.trim();
    const rating = document.getElementById("fitRating").value;
    const returnReason = document.getElementById("returnReason").value;
    const message = document.getElementById("feedbackText").value.trim();

    if (!product || !message) {
        alert("Please fill all feedback fields!");
        return;
    }

    feedbackList.push({
        product: product,
        rating: rating,
        returnReason: returnReason,
        message: message
    });

    localStorage.setItem(
        "stylemateFeedback",
        JSON.stringify(feedbackList)
    );

    document.getElementById("feedbackResult").textContent =
        "Thank you! Your feedback has been submitted.";

    document.getElementById("feedbackProduct").value = "";
    document.getElementById("feedbackText").value = "";
    document.getElementById("fitRating").selectedIndex = 0;
    document.getElementById("returnReason").selectedIndex = 0;

    updateDashboard();
}

// ==========================================
// 13. DASHBOARD
// ==========================================

function updateDashboard() {

    const totalProducts = document.getElementById("totalProducts");
    const dashboardCart = document.getElementById("dashboardCart");
    const totalFeedback = document.getElementById("totalFeedback");

    if (totalProducts) {
        totalProducts.textContent = products.length;
    }

    if (dashboardCart) {
        dashboardCart.textContent = cart.length;
    }

    if (totalFeedback) {
        totalFeedback.textContent = feedbackList.length;
    }

    // Most Saved Outfits
    const savedOutfits = JSON.parse(
        localStorage.getItem("savedOutfits") || "[]"
    );

    const outfitContainer = document.getElementById("mostSavedOutfits");

    if (outfitContainer) {
        if (savedOutfits.length === 0) {
            outfitContainer.textContent = "No saved outfits yet.";
        } else {
            outfitContainer.innerHTML = savedOutfits.map((outfit, index) => `
                <p>
                    Outfit ${index + 1} -
                    ₹${outfit.price}
                </p>
            `).join("");
        }
    }

    // Top Sizing Issues
    const issueContainer = document.getElementById("topSizingIssues");

    if (issueContainer) {

        const issues = {};

        feedbackList.forEach(item => {

            if (item.rating !== "Perfect") {
                issues[item.rating] = (issues[item.rating] || 0) + 1;
            }

            if (item.returnReason) {
                issues[item.returnReason] =
                    (issues[item.returnReason] || 0) + 1;
            }

        });

        const sortedIssues = Object.entries(issues)
            .sort((a, b) => b[1] - a[1]);

        issueContainer.innerHTML = sortedIssues.length
            ? sortedIssues.map(issue => `
                <p>${issue[0]}: ${issue[1]}</p>
            `).join("")
            : "No sizing issues reported yet.";
    }
}
// ==========================================
// 14. WISHLIST
// ==========================================

function toggleWishlist(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) return;

    const index = wishlist.findIndex(
        item => item.id === productId
    );

    if (index === -1) {

        wishlist.push(product);
        alert("Added to Wishlist ❤️");

    } else {

        wishlist.splice(index, 1);
        alert("Removed from Wishlist");
    }

    updateWishlist();
}

function updateWishlist() {

    const wishlistCount = document.getElementById("wishlistCount");
    const wishlistItems = document.getElementById("wishlistItems");

    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }

    if (wishlistItems) {

        wishlistItems.innerHTML = wishlist.map(product => `
            <div>
                ${product.name} - ₹${product.price}

                <button onclick="toggleWishlist(${product.id})">
                    Remove
                </button>
            </div>
        `).join("");
    }

    localStorage.setItem(
        "stylemateWishlist",
        JSON.stringify(wishlist)
    );
}


// ==========================================
// 15. PRODUCT DETAILS
// ==========================================

function viewProduct(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) return;

    const details = document.getElementById("productDetails");

    if (!details) return;

    details.style.display = "block";

    document.getElementById("productDetailsContent").innerHTML = `

        <img src="${product.image}" width="300">

        <h2>${product.name}</h2>

        <p>Category: ${product.category}</p>

        <h3>₹${product.price}</h3>

        <p>Discover your perfect style with StyleMate.</p>

        <div style="display:flex; align-items:center; gap:10px;">

            <label>Select Size:</label>

            <select id="productSize"
                onchange="document.getElementById('selectedSizeText').textContent = this.value ? 'Selected Size: ' + this.value : 'Selected Size: None';">

                <option value="">Select Size</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>

            </select>

        </div>

        <p id="selectedSizeText">Selected Size: None</p>

        <br>

        <button onclick="addProductToBag(${product.id})">
            Add to Bag
        </button>
    `;

    details.scrollIntoView({
        behavior: "smooth"
    });
}

function closeProductDetails() {

    document.getElementById("productDetails").style.display = "none";
}

function addProductToBag(productId) {

    const size = document.getElementById("productSize").value;

    if (!size) {
        alert("Please select a size!");
        return;
    }

    const product = products.find(p => p.id === productId);

    if (!product) return;

    cart.push({
        ...product,
        size: size,
        quantity: 1
    });

    updateCart();
    updateDashboard();

    alert("Product added to bag!");
}


// ==========================================
// 16. ORDER HISTORY
// ==========================================

function displayOrderHistory() {

    const container = document.getElementById("orderHistoryItems");

    if (!container) return;

    if (orderHistory.length === 0) {
        container.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    container.innerHTML = orderHistory.map((order, index) => `

        <div class="order-card">

            <h3>Order Date: ${order.date}</h3>

            <p>
                Order Status:
                <strong>${order.status || "Confirmed"}</strong>
            </p>

            <p>Customer: ${order.customerName}</p>

            ${order.items.map(item => `
                <p>
                    ${item.name} - ₹${item.price}
                    (Size: ${item.size || "N/A"})
                </p>
            `).join("")}

            <h4>Total: ₹${order.total}</h4>

            <button
                style="background-color:red; color:white; padding:10px; border:none; cursor:pointer;"
                onclick="cancelOrder(${index})">

                Cancel Order
            </button>

        </div>

    `).join("");
}

function cancelOrder(index) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    orderHistory.splice(index, 1);

    localStorage.setItem(
        "stylemateOrders",
        JSON.stringify(orderHistory)
    );

    displayOrderHistory();

    alert("Order cancelled successfully!");
}


// ==========================================
// 17. LOGIN SECTION
// ==========================================

function showLogin() {

    const section = document.getElementById("loginSection");

    if (!section) return;

    section.style.display = "block";

    section.scrollIntoView({
        behavior: "smooth"
    });
}

function closeLogin() {

    const section = document.getElementById("loginSection");

    if (section) {
        section.style.display = "none";
    }
}

function loginUser() {

    const name = document.getElementById("loginName").value.trim();
    const email = document.getElementById("loginEmail").value.trim();

    if (!name || !email) {
        alert("Please enter your name and email!");
        return;
    }

    localStorage.setItem("stylemateUserName", name);
    localStorage.setItem("stylemateUserEmail", email);
    localStorage.setItem("stylemateLoggedIn", "true");

    alert("Welcome to StyleMate, " + name + "!");

    closeLogin();
}


// ==========================================
// 18. SORT PRODUCTS
// ==========================================

function sortProducts() {

    const sortValue = document.getElementById("sortProducts").value;

    applyFilters();

}


// ==========================================
// 19. LOGIN PAGE FUNCTIONS
// ==========================================

function demoLogin(event) {

    event.preventDefault();

    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;

    if (!email || !password) {
        alert("Please fill all details!");
        return false;
    }

    localStorage.setItem("stylemateLoggedIn", "true");
    localStorage.setItem("stylemateUserEmail", email);

    alert("Welcome back to StyleMate!");

    window.location.href = "index.html";

    return false;
}

function showSignup() {

    document.getElementById("loginBox").style.display = "none";
    document.getElementById("signupBox").style.display = "block";
}

function showLoginForm() {

    document.getElementById("signupBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

function demoSignup() {

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all signup details!");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    localStorage.setItem("stylemateUserName", name);
    localStorage.setItem("stylemateUserEmail", email);
    localStorage.setItem("stylemateLoggedIn", "true");

    alert("Welcome to StyleMate, " + name + "!");

    window.location.href = "index.html";
}


// ==========================================
// 20. PROFILE SIDEBAR
// ==========================================

function showProfileSidebar() {

    document.getElementById("profileSidebar").classList.add("active");
    document.getElementById("profileOverlay").classList.add("active");

    updateProfileName();
}

function closeProfileSidebar() {

    document.getElementById("profileSidebar").classList.remove("active");
    document.getElementById("profileOverlay").classList.remove("active");
}


// ==========================================
// 21. PROFILE MENU NAVIGATION
// ==========================================

function openProfileSection(sectionId) {

    closeProfileSidebar();

    let section = document.getElementById(sectionId);

    if (!section && sectionId === "wishlist") {
        section = document.getElementById("wishlistItems");
    }

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        alert("This section is not available yet.");
    }
}


// ==========================================
// 22. MY PROFILE PAGE
// ==========================================

function showProfileInfo() {

    const loggedIn = localStorage.getItem("stylemateLoggedIn");

    if (loggedIn !== "true") {

        window.location.href = "login.html";
        return;
    }

    const sidebar = document.getElementById("profileSidebar");
    const overlay = document.getElementById("profileOverlay");
    const profilePage = document.getElementById("myProfilePage");

    if (!sidebar || !overlay || !profilePage) return;

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    const name = localStorage.getItem("stylemateUserName") || "Not added";
    const email = localStorage.getItem("stylemateUserEmail") || "Not added";

    document.getElementById("myProfileName").textContent = name;
    document.getElementById("myProfileNameDetails").textContent = name;
    document.getElementById("myProfileEmail").textContent = email;
    displaySavedOutfits();
    profilePage.style.display = "block";
    profilePage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    
    
    });
}

function closeMyProfile() {

    const profilePage = document.getElementById("myProfilePage");

    if (profilePage) {
        profilePage.style.display = "none";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 23. UPDATE PROFILE NAME IN SIDEBAR
// ==========================================

function updateProfileName() {

    const name = localStorage.getItem("stylemateUserName");
    const profileName = document.getElementById("profileUserName");

    if (profileName) {

        if (localStorage.getItem("stylemateLoggedIn") === "true" && name) {
            profileName.textContent = "Hello, " + name;
        } else {
            profileName.textContent = "Welcome to StyleMate";
        }
    }
}


// ==========================================
// 24. ADDRESS BOOK
// ==========================================

function showAddressBook() {

    alert(
        "Address Book\n\nYour saved delivery addresses will appear here."
    );
}


// ==========================================
// 25. FAQs
// ==========================================

function showFAQs() {

    alert(
        "Frequently Asked Questions\n\n" +
        "1. How can I place an order?\nUse Add to Bag and Checkout.\n\n" +
        "2. Can I cancel an order?\nYes, from My Orders.\n\n" +
        "3. How can I save products?\nClick the Wishlist button."
    );
}


// ==========================================
// 26. HELP CENTER
// ==========================================

function showHelpCenter() {

    alert(
        "StyleMate Help Center\n\nFor demo support, contact: support@stylemate.com"
    );
}


// ==========================================
// 27. LOGOUT
// ==========================================

function profileLogout() {

    localStorage.removeItem("stylemateLoggedIn");

    closeProfileSidebar();

    updateProfileName();

    document.getElementById("myProfilePage").style.display = "none";

    alert("You have been logged out successfully!");
}


// ==========================================
// 28. INITIALIZE PAGE
// ==========================================

updateCart();
updateDashboard();
updateWishlist();
displayOrderHistory();
loadCheckoutPage();
updateProfileName();