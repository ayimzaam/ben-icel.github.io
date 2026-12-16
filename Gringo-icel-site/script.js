// 1. Store & Paystack Configuration
const WHATSAPP_NUMBER = "233530060507"; // Replace with your business WhatsApp number (country code + number, no +)
const PAYSTACK_PUBLIC_KEY = "pk_test_replace_with_your_public_key"; // Replace with your Paystack Public Key
const CURRENCY_SYMBOL = "GHS ";
const PAYSTACK_CURRENCY = "GHS";

// 2. Inventory Catalog (iPhone +laptop + Accessories)
// Note: Sample prices are illustrative placeholders—update them to match your current stock and pricing.
const products = [
  // iPhone 18 Series
  { id: 1801, series: "18", name: "iPhone 18 Pro Max", storage: "512GB", color: "Titanium Black", condition: "Brand New", battery: "100% (Factory Sealed)", price: 19000, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+18+Pro+Max" },
  { id: 1802, series: "18", name: "iPhone 18 Pro", storage: "256GB", color: "Natural Titanium", condition: "Brand New", battery: "100% (Factory Sealed)", price: 17000, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+18+Pro" },
  { id: 1803, series: "18", name: "iPhone 18 Plus", storage: "256GB", color: "Ultramarine", condition: "Brand New", battery: "100% (Factory Sealed)", price: 18800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+18+Plus" },
  { id: 1804, series: "18", name: "iPhone 18", storage: "128GB", color: "Midnight", condition: "Brand New", battery: "100% (Factory Sealed)", price: 16800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+18" },

  // iPhone 17 Series
  { id: 1701, series: "17", name: "iPhone 17 Pro Max", storage: "256GB", color: "Desert Titanium", condition: "Brand New", battery: "100% (Factory Sealed)", price: 20500, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+17+Pro+Max" },
  { id: 1702, series: "17", name: "iPhone 17 Pro", storage: "256GB", color: "White Titanium", condition: "Certified Used", battery: "98% Battery Health", price: 17200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+17+Pro" },
  { id: 1703, series: "17", name: "iPhone 17 Plus", storage: "128GB", color: "Teal", condition: "Brand New", battery: "100% (Factory Sealed)", price: 15900, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+17+Plus" },
  { id: 1704, series: "17", name: "iPhone 17", storage: "128GB", color: "Black", condition: "Brand New", battery: "100% (Factory Sealed)", price: 14500, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+17" },

  // iPhone 16 Series
  { id: 1601, series: "16", name: "iPhone 16 Pro Max", storage: "256GB", color: "Desert Titanium", condition: "Brand New", battery: "100% (Factory Sealed)", price: 17800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+16+Pro+Max" },
  { id: 1602, series: "16", name: "iPhone 16 Pro", storage: "128GB", color: "Black Titanium", condition: "Certified Used", battery: "95% Battery Health", price: 14200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+16+Pro" },
  { id: 1603, series: "16", name: "iPhone 16 Plus", storage: "128GB", color: "Pink", condition: "Certified Used", battery: "96% Battery Health", price: 12500, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+16+Plus" },
  { id: 1604, series: "16", name: "iPhone 16", storage: "128GB", color: "Ultramarine", condition: "Certified Used", battery: "94% Battery Health", price: 11200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+16" },

  // iPhone 15 Series
  { id: 1501, series: "15", name: "iPhone 15 Pro Max", storage: "256GB", color: "Natural Titanium", condition: "Certified Used", battery: "92% Battery Health", price: 13400, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+15+Pro+Max" },
  { id: 1502, series: "15", name: "iPhone 15 Pro", storage: "128GB", color: "Blue Titanium", condition: "Certified Used", battery: "91% Battery Health", price: 11500, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+15+Pro" },
  { id: 1503, series: "15", name: "iPhone 15 Plus", storage: "128GB", color: "Blue", condition: "Certified Used", battery: "92% Battery Health", price: 10300, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+15+Plus" },
  { id: 1504, series: "15", name: "iPhone 15", storage: "128GB", color: "Black", condition: "Certified Used", battery: "93% Battery Health", price: 9200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+15" },

  // iPhone 14 Series
  { id: 1401, series: "14", name: "iPhone 14 Pro Max", storage: "256GB", color: "Deep Purple", condition: "Certified Used", battery: "90% Battery Health", price: 10200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+14+Pro+Max" },
  { id: 1402, series: "14", name: "iPhone 14 Pro", storage: "128GB", color: "Space Black", condition: "Certified Used", battery: "89% Battery Health", price: 8800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+14+Pro" },
  { id: 1403, series: "14", name: "iPhone 14 Plus", storage: "128GB", color: "Purple", condition: "Certified Used", battery: "90% Battery Health", price: 7900, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+14+Plus" },
  { id: 1404, series: "14", name: "iPhone 14", storage: "128GB", color: "Starlight", condition: "Certified Used", battery: "91% Battery Health", price: 7200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+14" },

  // iPhone 13 Series
  { id: 1301, series: "13", name: "iPhone 13 Pro Max", storage: "256GB", color: "Sierra Blue", condition: "Certified Used", battery: "88% Battery Health", price: 7900, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+13+Pro+Max" },
  { id: 1302, series: "13", name: "iPhone 13 Pro", storage: "128GB", color: "Graphite", condition: "Certified Used", battery: "87% Battery Health", price: 6800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+13+Pro" },
  { id: 1303, series: "13", name: "iPhone 13", storage: "128GB", color: "Midnight", condition: "Certified Used", battery: "89% Battery Health", price: 5800, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+13" },
  { id: 1304, series: "13", name: "iPhone 13 mini", storage: "128GB", color: "Pink", condition: "Certified Used", battery: "87% Battery Health", price: 4900, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+13+mini" },

  // iPhone 12 Series
  { id: 1201, series: "12", name: "iPhone 12 Pro Max", storage: "256GB", color: "Pacific Blue", condition: "Certified Used", battery: "86% Battery Health", price: 6100, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+12+Pro+Max" },
  { id: 1202, series: "12", name: "iPhone 12 Pro", storage: "128GB", color: "Gold", condition: "Certified Used", battery: "85% Battery Health", price: 5200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+12+Pro" },
  { id: 1203, series: "12", name: "iPhone 12", storage: "128GB", color: "White", condition: "Certified Used", battery: "87% Battery Health", price: 4400, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+12" },

  // iPhone 11 Series
  { id: 1101, series: "11", name: "iPhone 11 Pro Max", storage: "256GB", color: "Midnight Green", condition: "Certified Used", battery: "85% Battery Health", price: 4300, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+11+Pro+Max" },
  { id: 1102, series: "11", name: "iPhone 11 Pro", storage: "64GB", color: "Space Gray", condition: "Certified Used", battery: "84% Battery Health", price: 3700, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+11+Pro" },
  { id: 1103, series: "11", name: "iPhone 11", storage: "128GB", color: "Black", condition: "Certified Used", battery: "86% Battery Health", price: 3200, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=iPhone+11" },

  // Accessories
  { id: 9001, series: "acc", name: "Apple 20W USB-C Power Adapter", storage: "Original", color: "White", condition: "Accessory", battery: "1-Year Warranty", price: 380, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=20W+Adapter" },
  { id: 9002, series: "acc", name: "AirPods Pro (2nd Gen USB-C)", storage: "MagSafe Case", color: "White", condition: "Accessory", battery: "1-Year Warranty", price: 3400, image: "https://placehold.co/400x300/f5f5f7/1d1d1f?text=AirPods+Pro+2" }
];

let cart = JSON.parse(localStorage.getItem("iphone_cart")) || [];
let activeCondition = "all";
let activeSeries = "all";
let searchQuery = "";

const grid = document.getElementById("product-grid");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");

function renderProducts() {
  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCondition = activeCondition === "all" || item.condition === activeCondition;
    const matchesSeries = activeSeries === "all" || item.series === activeSeries;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.storage.toLowerCase().includes(q) ||
      item.color.toLowerCase().includes(q) ||
      item.condition.toLowerCase().includes(q);
    return matchesCondition && matchesSeries && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No matching iPhones found. Try another model or reset your filters.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
    <div class="card">
      <div>
        <span class="badge">${item.condition}</span>
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <h3>${item.name} (${item.storage})</h3>
        <p class="specs">${item.color} • ${item.battery}</p>
      </div>
      <div>
        <div class="price">${CURRENCY_SYMBOL}${item.price.toLocaleString()}</div>
        <button class="add-btn" type="button" onclick="addToCart(${item.id})">Add to Bag</button>
      </div>
    </div>
  `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.remove("hidden");
  cartBackdrop.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.add("hidden");
  cartBackdrop.classList.add("hidden");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveAndRenderCart();
  openCart();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem("iphone_cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.reduce((sum, i) => sum + i.qty, 0);

  const itemsEl = document.getElementById("cart-items");
  if (cart.length === 0) {
    itemsEl.innerHTML = "<p>Your bag is empty.</p>";
  } else {
    itemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name} (${item.storage})</strong><br/>
          <small>${CURRENCY_SYMBOL}${item.price.toLocaleString()} each</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById("cart-total").textContent = `${CURRENCY_SYMBOL}${total.toLocaleString()}`;
}

function getValidatedCheckoutDetails(requireEmail = false) {
  if (cart.length === 0) {
    alert("Add at least one item to your bag first.");
    return null;
  }

  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const location = document.getElementById("customer-location").value.trim();

  if (!name || !phone || !location || (requireEmail && !email)) {
    alert(
      requireEmail
        ? "Please enter your name, email, phone number, and delivery location."
        : "Please enter your name, phone number, and delivery location."
    );
    return null;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const orderSummary = cart
    .map((i) => `${i.name} (${i.storage}, ${i.condition}) x${i.qty}`)
    .join(", ");

  return { name, email, phone, location, total, orderSummary };
}

// Paystack Inline Checkout (Mobile Money & Card)
document.getElementById("pay-paystack").onclick = () => {
  const details = getValidatedCheckoutDetails(true);
  if (!details) return;

  if (typeof PaystackPop === "undefined") {
    alert("Paystack script did not load. Check your connection or use WhatsApp checkout.");
    return;
  }

  const popup = new PaystackPop();
  popup.newTransaction({
    key: PAYSTACK_PUBLIC_KEY,
    email: details.email,
    amount: Math.round(details.total * 100),
    currency: PAYSTACK_CURRENCY,
    channels: ["mobile_money", "card"],
    ref: "APEX_" + Date.now(),
    metadata: {
      custom_fields: [
        { display_name: "Customer Name", variable_name: "customer_name", value: details.name },
        { display_name: "Phone Number", variable_name: "phone_number", value: details.phone },
        { display_name: "Delivery Location", variable_name: "delivery_location", value: details.location },
        { display_name: "Items Ordered", variable_name: "items_ordered", value: details.orderSummary }
      ]
    },
    onSuccess: (transaction) => {
      cart = [];
      saveAndRenderCart();
      closeCart();
      alert(
        `Payment received! Reference: ${transaction.reference}\n` +
          `Thank you, ${details.name}. We will contact you shortly regarding delivery.`
      );
    },
    onCancel: () => {
      console.log("Customer closed the payment modal.");
    },
    onError: (error) => {
      alert("Payment error: " + error.message);
    }
  });
};

// WhatsApp Order Checkout
document.getElementById("checkout-whatsapp").onclick = () => {
  const details = getValidatedCheckoutDetails(false);
  if (!details) return;

  const summaryLines = cart
    .map(
      (i) =>
        `- ${i.name} (${i.storage}, ${i.condition}) x${i.qty}: ${CURRENCY_SYMBOL}${(i.price * i.qty).toLocaleString()}`
    )
    .join("%0A");

  const message =
    `Hello! I want to place an order from Apex iPhones:%0A%0A` +
    `${summaryLines}%0A%0A` +
    `*Total:* ${CURRENCY_SYMBOL}${details.total.toLocaleString()}%0A` +
    `*Name:* ${details.name}%0A` +
    `*Phone:* ${details.phone}%0A` +
    `*Delivery:* ${details.location}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
};

// Event Listeners
document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    activeCondition = btn.dataset.condition;
    renderProducts();
  });
});

document.querySelectorAll(".series-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".series-btn.active").classList.remove("active");
    btn.classList.add("active");
    activeSeries = btn.dataset.series;
    renderProducts();
  });
});

document.getElementById("cart-btn").onclick = openCart;
document.getElementById("close-cart").onclick = closeCart;
cartBackdrop.onclick = closeCart;

renderProducts();
saveAndRenderCart();