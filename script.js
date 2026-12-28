
/* =========================================================
   VELVET MALANIN BEAUTY & STYLE
   COMPLETE PRICE-ON-REQUEST WEBSITE JAVASCRIPT
========================================================= */


/* 1. WEBSITE CONFIGURATION */

const WEBSITE_CONFIG = {
    businessName: "VELVET MALANIN BEAUTY & STYLE",
    whatsappNumber: "232 73 024307",
    defaultCurrency: "USD",
    cartStorageKey: "velvetMalaninBeautyStyleCart",
    currencyStorageKey: "velvetMalaninBeautyStyleCurrency"
};

const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];


/* 2. PRODUCT DATABASE */

const PRODUCTS = [

    // WOMEN'S FASHION
    {
        id: "cloth001",
        name: "Elegant Women's Dress",
        category: "Clothing",
        gender: "Women",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "cloth002",
        name: "Luxury Fashion Outfit",
        category: "Clothing",
        gender: "Women",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "cloth003",
        name: "Classic Women's Style",
        category: "Clothing",
        gender: "Women",
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85"
    },

    // MEN'S FASHION
    {
        id: "cloth004",
        name: "Men's Premium Polo Shirt",
        category: "Clothing",
        gender: "Men",
        image: "images/mens-premium-polo-shirt.png"
    },
    {
        id: "cloth005",
        name: "Men's Casual Shirt",
        category: "Clothing",
        gender: "Men",
        image: "images/mens-casual-shirt.png"
    },
    {
        id: "cloth006",
        name: "Men's Classic Jeans",
        category: "Clothing",
        gender: "Men",
        image: "images/mens-classic-jeans.png"
    },

    // PERFUMES
    {
        id: "perf001",
        name: "Luxury Signature Perfume",
        category: "Perfume",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "perf002",
        name: "Elegant Floral Fragrance",
        category: "Perfume",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "perf003",
        name: "Premium Oud Collection",
        category: "Perfume",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=85"
    },

    // HAIR
    {
        id: "hair001",
        name: "Deep Curly Hair",
        category: "Hair",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "hair002",
        name: "Water Wave Hair",
        category: "Hair",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: "hair003",
        name: "Kinky Curly Hair",
        category: "Hair",
        image: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=800&q=85"
    }

];


/* 3. WEBSITE STATE */

let shoppingCart = [];

let currentCurrency = WEBSITE_CONFIG.defaultCurrency;

let currentClothingFilter = "all";


/* 4. DOM ELEMENTS */

const currencySelector = document.getElementById("currencySelector");

const clothingProducts = document.getElementById("clothingProducts");
const perfumeProducts = document.getElementById("perfumeProducts");
const hairProducts = document.getElementById("hairProducts");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartButton = document.getElementById("closeCart");

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const bookingForm = document.getElementById("bookingForm");
const bookingService = document.getElementById("bookingService");

const contactWhatsApp = document.getElementById("contactWhatsApp");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


/* 5. HTML ESCAPING */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


/* 6. PRODUCT IMAGE FALLBACK */

function setupImageFallbacks(container) {

    if (!container) return;

    container.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", function () {

            if (this.dataset.fallbackUsed === "true") return;

            this.dataset.fallbackUsed = "true";

            this.src =
                "data:image/svg+xml;charset=UTF-8," +
                encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="500">
                        <rect width="100%" height="100%" fill="#eee8e3"/>
                        <text x="50%" y="48%" text-anchor="middle"
                            font-family="Arial" font-size="25" fill="#777">
                            Image unavailable
                        </text>
                        <text x="50%" y="56%" text-anchor="middle"
                            font-family="Arial" font-size="15" fill="#999">
                            Please check the image file
                        </text>
                    </svg>
                `);

        });

    });

}


/* 7. RENDER PRODUCTS */

function renderProducts() {

    const containers = [
        clothingProducts,
        perfumeProducts,
        hairProducts
    ];

    containers.forEach(container => {

        if (container) {
            container.innerHTML = "";
        }

    });

    PRODUCTS.forEach(product => {

        if (
            product.category === "Clothing" &&
            currentClothingFilter !== "all" &&
            product.gender !== currentClothingFilter
        ) {
            return;
        }

        const container =
            product.category === "Clothing"
                ? clothingProducts
                : product.category === "Perfume"
                    ? perfumeProducts
                    : product.category === "Hair"
                        ? hairProducts
                        : null;

        if (!container) return;

        const productCard = document.createElement("article");

        productCard.className = "product-card";

        const sizeSelector = product.category === "Clothing"
            ? `
                <div class="product-size-selector">

                    <label for="size-${product.id}">
                        Select Size:
                    </label>

                    <select
                        id="size-${product.id}"
                        class="product-size"
                        aria-label="Select size for ${escapeHTML(product.name)}"
                    >
                        <option value="">Choose Size</option>

                        ${CLOTHING_SIZES.map(size => `
                            <option value="${size}">
                                ${size}
                            </option>
                        `).join("")}

                    </select>

                </div>
            `
            : "";

        productCard.innerHTML = `

            <div class="product-image">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3>${escapeHTML(product.name)}</h3>

                <p class="product-price">
                    Price on Request
                </p>

                ${sizeSelector}

                <button
                    type="button"
                    class="add-to-cart"
                    data-product-id="${escapeHTML(product.id)}"
                >
                    ADD TO BAG
                </button>

            </div>

        `;

        container.appendChild(productCard);

    });

    if (clothingProducts && clothingProducts.children.length === 0) {

        clothingProducts.innerHTML = `
            <p class="empty-products">
                No products available in this collection yet.
            </p>
        `;

    }

    containers.forEach(setupImageFallbacks);

}


/* 8. LOAD SHOPPING CART */

function loadCart() {

    try {

        const savedCart = localStorage.getItem(
            WEBSITE_CONFIG.cartStorageKey
        );

        if (!savedCart) {

            shoppingCart = [];
            return;

        }

        const parsedCart = JSON.parse(savedCart);

        if (!Array.isArray(parsedCart)) {

            shoppingCart = [];
            return;

        }

        shoppingCart = parsedCart.filter(item => {

            if (!item || typeof item !== "object") return false;

            const product = PRODUCTS.find(
                product => product.id === item.id
            );

            if (!product) return false;

            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 99
            ) {
                return false;
            }

            if (
                product.category === "Clothing" &&
                !CLOTHING_SIZES.includes(item.size)
            ) {
                return false;
            }

            return true;

        }).map(item => ({
            id: item.id,
            size: item.size || "",
            quantity: Number(item.quantity)
        }));

    } catch (error) {

        console.error("Could not load shopping cart:", error);

        shoppingCart = [];

    }

}


/* 9. SAVE SHOPPING CART */

function saveCart() {

    try {

        localStorage.setItem(
            WEBSITE_CONFIG.cartStorageKey,
            JSON.stringify(shoppingCart)
        );

    } catch (error) {

        console.error("Could not save shopping cart:", error);

        alert("Your browser could not save the shopping bag. Please check your browser storage settings.");

    }

}


/* 10. ADD PRODUCT TO CART */

function addToCart(productId, selectedSize = "") {

    const product = PRODUCTS.find(
        item => item.id === productId
    );

    if (!product) return;

    if (
        product.category === "Clothing" &&
        !CLOTHING_SIZES.includes(selectedSize)
    ) {

        alert("Please select a clothing size before adding to bag.");

        return;

    }

    const existingItem = shoppingCart.find(item =>
        item.id === productId &&
        (item.size || "") === selectedSize
    );

    if (existingItem) {

        if (existingItem.quantity >= 99) {

            alert("Maximum quantity is 99.");

            return;

        }

        existingItem.quantity++;

    } else {

        shoppingCart.push({
            id: product.id,
            size: selectedSize,
            quantity: 1
        });

    }

    saveCart();

    renderCart();

    openCart();

}


/* 11. REMOVE PRODUCT FROM CART */

function removeFromCart(productId, selectedSize = "") {

    shoppingCart = shoppingCart.filter(item =>
        !(
            item.id === productId &&
            (item.size || "") === selectedSize
        )
    );

    saveCart();

    renderCart();

}


/* 12. CHANGE PRODUCT QUANTITY */

function changeQuantity(productId, selectedSize, change) {

    if (![1, -1].includes(change)) return;

    const item = shoppingCart.find(item =>
        item.id === productId &&
        (item.size || "") === selectedSize
    );

    if (!item) return;

    if (change === 1 && item.quantity >= 99) {

        alert("Maximum quantity is 99.");

        return;

    }

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId, selectedSize);

        return;

    }

    saveCart();

    renderCart();

}


/* 13. CART ITEM COUNT */

function calculateCartCount() {

    return shoppingCart.reduce(
        (total, item) => total + item.quantity,
        0
    );

}


/* 14. DISPLAY SHOPPING CART */

function renderCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (shoppingCart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your shopping bag is empty.
            </p>
        `;

    }

    shoppingCart.forEach(item => {

        const product = PRODUCTS.find(
            product => product.id === item.id
        );

        if (!product) return;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        const sizeInformation = product.category === "Clothing"
            ? `<p class="cart-item-size">Size: ${escapeHTML(item.size)}</p>`
            : "";

        itemElement.innerHTML = `

            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                loading="lazy"
            >

            <div class="cart-item-details">

                <h4>${escapeHTML(product.name)}</h4>

                ${sizeInformation}

                <p class="cart-item-price">
                    Price on Request
                </p>

                <div class="cart-quantity">

                    <button
                        type="button"
                        class="quantity-decrease"
                        data-id="${escapeHTML(product.id)}"
                        data-size="${escapeHTML(item.size || "")}"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        class="quantity-increase"
                        data-id="${escapeHTML(product.id)}"
                        data-size="${escapeHTML(item.size || "")}"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                type="button"
                class="remove-cart-item"
                data-id="${escapeHTML(product.id)}"
                data-size="${escapeHTML(item.size || "")}"
            >
                Remove
            </button>

        `;

        cartItemsContainer.appendChild(itemElement);

    });

    setupImageFallbacks(cartItemsContainer);

    if (cartCount) {
        cartCount.textContent = calculateCartCount();
    }

    if (cartTotal) {
        cartTotal.textContent = "Price to be confirmed";
    }

}


/* 15. OPEN SHOPPING CART */

function openCart() {

    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.add("active");

    cartOverlay.classList.add("active");

    document.body.classList.add("cart-open");

}


/* 16. CLOSE SHOPPING CART */

function closeCart() {

    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.remove("active");

    cartOverlay.classList.remove("active");

    document.body.classList.remove("cart-open");

}


/* 17. CHANGE PREFERRED CURRENCY */

function changeCurrency() {

    if (!currencySelector) return;

    const selectedCurrency = currencySelector.value;

    currentCurrency = ["USD", "SLE"].includes(selectedCurrency)
        ? selectedCurrency
        : WEBSITE_CONFIG.defaultCurrency;

    try {

        localStorage.setItem(
            WEBSITE_CONFIG.currencyStorageKey,
            currentCurrency
        );

    } catch (error) {

        console.warn("Currency preference could not be saved.");

    }

}


/* 18. LOAD CURRENCY PREFERENCE */

function loadCurrencyPreference() {

    try {

        const savedCurrency = localStorage.getItem(
            WEBSITE_CONFIG.currencyStorageKey
        );

        if (["USD", "SLE"].includes(savedCurrency)) {
            currentCurrency = savedCurrency;
        }

    } catch (error) {

        currentCurrency = WEBSITE_CONFIG.defaultCurrency;

    }

    if (currencySelector) {
        currencySelector.value = currentCurrency;
    }

}


/* 19. WHATSAPP NUMBER VALIDATION */

function getWhatsAppNumber() {

    const configuredNumber = String(
        WEBSITE_CONFIG.whatsappNumber || ""
    ).trim();

    if (!configuredNumber) {

        alert(
            "Please configure the business WhatsApp number in script.js."
        );

        return null;

    }

    const number = configuredNumber.replace(/\D/g, "");

    if (number.length < 10 || number.length > 15) {

        alert(
            "The business WhatsApp number is invalid. Please check script.js."
        );

        return null;

    }

    return number;

}


/* 20. OPEN WHATSAPP */

function sendToWhatsApp(message) {

    const phoneNumber = getWhatsAppNumber();

    if (!phoneNumber) return;

    const whatsappURL =
        "https://wa.me/" +
        phoneNumber +
        "?text=" +
        encodeURIComponent(message);

    const whatsappWindow = window.open(
        whatsappURL,
        "_blank"
    );

    if (whatsappWindow) {
        whatsappWindow.opener = null;
    } else {
        window.location.href = whatsappURL;
    }

}


/* 21. WHATSAPP CHECKOUT - PRICE ON REQUEST */

function checkoutCart() {

    if (shoppingCart.length === 0) {

        alert("Your shopping bag is empty.");

        return;

    }

    let message = `
Hello ${WEBSITE_CONFIG.businessName}!

I would like to request prices and place an order.

ORDER DETAILS:
`;

    shoppingCart.forEach((item, index) => {

        const product = PRODUCTS.find(
            product => product.id === item.id
        );

        if (!product) return;

        message += `

${index + 1}. ${product.name}
Category: ${product.category}
`;

        if (product.category === "Clothing") {
            message += `Size: ${item.size}\n`;
        }

        message += `Quantity: ${item.quantity}
`;

    });

    message += `

PREFERRED CURRENCY: ${currentCurrency}

PRICE REQUEST:

Please recommend your best prices for the selected products.

Kindly confirm:

1. Product availability.
2. Your recommended prices.
3. Delivery options and delivery costs.
4. Estimated delivery time.

I would like to confirm the final prices with you before completing my order.

Thank you!
`;

    sendToWhatsApp(message);

}


/* 22. BOOKING SERVICE BUTTONS */

function setupServiceButtons() {

    const serviceButtons = document.querySelectorAll(
        ".book-service, .service-button"
    );

    serviceButtons.forEach(button => {

        button.addEventListener("click", () => {

            const service = button.dataset.service;

            if (bookingService && service) {

                const matchingOption = Array.from(
                    bookingService.options
                ).some(option => option.value === service);

                if (matchingOption) {
                    bookingService.value = service;
                } else {
                    console.warn(
                        "This service is not currently in the booking dropdown:",
                        service
                    );
                }

            }

            const bookingSection = document.getElementById("booking");

            if (bookingSection) {

                bookingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

}


/* 23. SET MINIMUM BOOKING DATE */

function setMinimumBookingDate() {

    const bookingDate = document.getElementById("bookingDate");

    if (!bookingDate) return;

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;

}


/* 24. APPOINTMENT BOOKING */

function setupBookingForm() {

    if (!bookingForm) return;

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!bookingForm.reportValidity()) return;

        const customerNameElement = document.getElementById("customerName");
        const customerPhoneElement = document.getElementById("customerPhone");
        const bookingDateElement = document.getElementById("bookingDate");
        const bookingTimeElement = document.getElementById("bookingTime");
        const bookingMessageElement = document.getElementById("bookingMessage");

        if (
            !customerNameElement ||
            !customerPhoneElement ||
            !bookingService ||
            !bookingDateElement ||
            !bookingTimeElement
        ) {

            console.error("One or more booking form fields are missing.");

            alert("The booking form is incomplete. Please contact the website administrator.");

            return;

        }

        const customerName = customerNameElement.value.trim();

        const customerPhone = customerPhoneElement.value.trim();

        const service = bookingService.value;

        const date = bookingDateElement.value;

        const time = bookingTimeElement.value;

        const additionalMessage = bookingMessageElement
            ? bookingMessageElement.value.trim()
            : "";

        if (
            !customerName ||
            !customerPhone ||
            !service ||
            !date ||
            !time
        ) {

            alert("Please complete all required fields.");

            return;

        }

        const selectedDate = new Date(date + "T00:00:00");

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate < today
        ) {

            alert("Please select today or a future date.");

            return;

        }

        const message = `

Hello ${WEBSITE_CONFIG.businessName}!

I would like to request a beauty appointment.

CUSTOMER DETAILS

Name: ${customerName}
Phone: ${customerPhone}

SERVICE DETAILS

Service: ${service}
Preferred Date: ${date}
Preferred Time: ${time}

Additional Message:
${additionalMessage || "No additional message."}

Please confirm if this appointment is available.

Thank you!
`;

        sendToWhatsApp(message);

    });

}


/* 25. CONTACT WHATSAPP BUTTON */

function setupContactButton() {

    if (!contactWhatsApp) return;

    contactWhatsApp.addEventListener("click", () => {

        const message = `

Hello ${WEBSITE_CONFIG.businessName}!

I would like to make an enquiry about your products and services.

Please provide more information.

Thank you!
`;

        sendToWhatsApp(message);

    });

}


/* 26. MOBILE NAVIGATION */

function setupMobileNavigation() {

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}


/* 27. UPDATE COPYRIGHT YEAR */

function updateCopyrightYear() {

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

}


/* 28. CART EVENT LISTENERS */

function setupCartEvents() {

    if (cartButton) {
        cartButton.addEventListener("click", openCart);
    }

    if (closeCartButton) {
        closeCartButton.addEventListener("click", closeCart);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", closeCart);
    }

    if (checkoutButton) {
        checkoutButton.addEventListener("click", checkoutCart);
    }

    document.addEventListener("click", event => {

        const target = event.target;

        if (!(target instanceof Element)) return;

        const addButton = target.closest(".add-to-cart");

        if (addButton) {

            const productId = addButton.dataset.productId;

            const sizeSelector = document.getElementById(
                `size-${productId}`
            );

            const selectedSize = sizeSelector
                ? sizeSelector.value
                : "";

            addToCart(productId, selectedSize);

            return;

        }

        const removeButton = target.closest(".remove-cart-item");

        if (removeButton) {

            removeFromCart(
                removeButton.dataset.id,
                removeButton.dataset.size || ""
            );

            return;

        }

        const increaseButton = target.closest(".quantity-increase");

        if (increaseButton) {

            changeQuantity(
                increaseButton.dataset.id,
                increaseButton.dataset.size || "",
                1
            );

            return;

        }

        const decreaseButton = target.closest(".quantity-decrease");

        if (decreaseButton) {

            changeQuantity(
                decreaseButton.dataset.id,
                decreaseButton.dataset.size || "",
                -1
            );

        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeCart();
        }

    });

}


/* 29. CLOTHING FILTER FUNCTIONALITY */

function setupClothingFilters() {

    const filterButtons = document.querySelectorAll(
        ".clothing-filter"
    );

    if (!filterButtons.length) return;

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            if (!["all", "Men", "Women"].includes(selectedFilter)) {

                console.warn("Unknown clothing filter:", selectedFilter);

                return;

            }

            currentClothingFilter = selectedFilter;

            filterButtons.forEach(item => {

                const isActive = item === button;

                item.classList.toggle("active", isActive);

                item.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });

            renderProducts();

        });

        const isActive =
            button.dataset.filter === currentClothingFilter;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}


/* 30. INITIALIZE WEBSITE */

function initializeWebsite() {

    loadCurrencyPreference();

    loadCart();

    renderProducts();

    setupClothingFilters();

    renderCart();

    setupCartEvents();

    setupServiceButtons();

    setMinimumBookingDate();

    setupBookingForm();

    setupContactButton();

    setupMobileNavigation();

    updateCopyrightYear();

    if (currencySelector) {
        currencySelector.addEventListener("change", changeCurrency);
    }

    console.log(
        `${WEBSITE_CONFIG.businessName} website initialized successfully.`
    );

}


/* 31. START WEBSITE */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
