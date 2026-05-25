// Global State Management
const state = {
  token: localStorage.getItem("token") || null,
  user: JSON.parse(localStorage.getItem("user")) || null,
  cart: JSON.parse(localStorage.getItem("cart")) || [],
  restaurants: [],
  foods: [],
  categories: [],
  orders: []
};

// Config Constants
const API_BASE = "/api/v1";

// DOM Selector Elements
const elements = {
  authModal: document.getElementById("auth-modal"),
  loginForm: document.getElementById("login-form"),
  registerForm: document.getElementById("register-form"),
  authTitle: document.getElementById("auth-title"),
  authSubtitle: document.getElementById("auth-subtitle"),
  toggleToRegister: document.getElementById("toggle-to-register"),
  toggleToLogin: document.getElementById("toggle-to-login"),
  
  navRestaurants: document.getElementById("nav-restaurants"),
  navFoods: document.getElementById("nav-foods"),
  navOrders: document.getElementById("nav-orders"),
  navProfile: document.getElementById("nav-profile"),
  
  secRestaurants: document.getElementById("section-restaurants"),
  secFoods: document.getElementById("section-foods"),
  secOrders: document.getElementById("section-orders"),
  secProfile: document.getElementById("section-profile"),
  
  restaurantsGrid: document.getElementById("restaurants-grid"),
  foodsGrid: document.getElementById("foods-grid"),
  ordersContainer: document.getElementById("orders-container"),
  
  sidebarUserAvatar: document.getElementById("sidebar-user-avatar"),
  sidebarUserName: document.getElementById("sidebar-user-name"),
  sidebarUserRole: document.getElementById("sidebar-user-role"),
  logoutBtn: document.getElementById("logout-btn"),
  loginTriggerBtn: document.getElementById("login-trigger-btn"),
  
  cartBtn: document.getElementById("cart-btn"),
  cartCount: document.getElementById("cart-count"),
  cartModal: document.getElementById("cart-modal"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  cartItemsContainer: document.getElementById("cart-items-container"),
  cartTotal: document.getElementById("cart-total"),
  checkoutBtn: document.getElementById("checkout-btn"),
  
  profileForm: document.getElementById("profile-form"),
  profileImg: document.getElementById("profile-img"),
  profileTitleName: document.getElementById("profile-title-name"),
  profileUserRole: document.getElementById("profile-user-role"),
  profileUsername: document.getElementById("profile-username"),
  profileEmail: document.getElementById("profile-email"),
  profilePhone: document.getElementById("profile-phone"),
  profileAddress: document.getElementById("profile-address"),
  
  createRestBtn: document.getElementById("create-restaurant-btn"),
  createRestModal: document.getElementById("create-restaurant-modal"),
  closeRestModal: document.getElementById("close-rest-modal"),
  createRestForm: document.getElementById("create-restaurant-form"),
  
  createFoodBtn: document.getElementById("create-food-btn"),
  createFoodModal: document.getElementById("create-food-modal"),
  closeFoodModal: document.getElementById("close-food-modal"),
  createFoodForm: document.getElementById("create-food-form"),
  newFoodRestaurant: document.getElementById("new-food-restaurant"),
  
  searchInput: document.getElementById("search-input")
};

// --- Unified API Fetch Client ---
async function apiCall(endpoint, method = "GET", body = null) {
  const headers = {
    "Content-Type": "application/json"
  };
  
  if (state.token) {
    headers["Authorization"] = `Bearer ${state.token}`;
  }
  
  const options = {
    method,
    headers
  };
  
  if (body) {
    options.body = JSON.stringify(body);
  }
  
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }
    return data;
  } catch (error) {
    alert(`API Error: ${error.message}`);
    throw error;
  }
}

// --- App Shell Initialization ---
function initApp() {
  updateUserInterface();
  setupEventListeners();
  loadRestaurants();
  loadFoods();
  updateCartBadge();
}

// --- Dynamic Auth UI Updates ---
function updateUserInterface() {
  if (state.token && state.user) {
    // Session Active
    elements.sidebarUserName.textContent = state.user.userName;
    elements.sidebarUserRole.textContent = state.user.usertype.toUpperCase();
    elements.sidebarUserAvatar.src = state.user.profile || "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_640.png";
    
    elements.logoutBtn.classList.remove("hidden");
    elements.loginTriggerBtn.classList.add("hidden");
    elements.authModal.classList.add("hidden");
    
    // Check Admin Privileges
    if (state.user.usertype === "admin") {
      elements.createRestBtn.classList.remove("hidden");
      elements.createFoodBtn.classList.remove("hidden");
    } else {
      elements.createRestBtn.classList.add("hidden");
      elements.createFoodBtn.classList.add("hidden");
    }
    
    // Populate profile form details
    elements.profileImg.src = state.user.profile || "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_640.png";
    elements.profileTitleName.textContent = state.user.userName;
    elements.profileUserRole.textContent = state.user.usertype.toUpperCase();
    elements.profileUsername.value = state.user.userName;
    elements.profileEmail.value = state.user.email;
    elements.profilePhone.value = state.user.phone;
    
    // Render address appropriately (checks if stored as array/JSON or string)
    let formattedAddress = state.user.address;
    if (typeof formattedAddress === "object" && formattedAddress !== null) {
      formattedAddress = Array.isArray(formattedAddress) ? formattedAddress.join(", ") : JSON.stringify(formattedAddress);
    }
    elements.profileAddress.value = formattedAddress || "";
  } else {
    // Guest Session
    elements.sidebarUserName.textContent = "Guest User";
    elements.sidebarUserRole.textContent = "CUSTOMER";
    elements.sidebarUserAvatar.src = "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_640.png";
    
    elements.logoutBtn.classList.add("hidden");
    elements.loginTriggerBtn.classList.remove("hidden");
    elements.createRestBtn.classList.add("hidden");
    elements.createFoodBtn.classList.add("hidden");
  }
}

// --- Load Core Dashboard Data ---
async function loadRestaurants() {
  try {
    const res = await apiCall("/resturant/getAll");
    state.restaurants = res.resturants || [];
    renderRestaurants(state.restaurants);
    populateRestaurantSelect();
  } catch (error) {
    console.error("Failed to load restaurants", error);
  }
}

async function loadFoods() {
  try {
    const res = await apiCall("/food/getAll");
    state.foods = res.foods || [];
    renderFoods(state.foods);
  } catch (error) {
    console.error("Failed to load foods", error);
  }
}

async function loadOrders() {
  if (!state.token) return;
  try {
    // There is no specific getAllOrders route in userRoutes, but placing an order creates it.
    // In our orderModel, orders are mapped. Let's do a fetch or check if there is an endpoint.
    // Standard mock or fetching if available.
    // Let's render state.orders or placeholder if empty
    renderOrders();
  } catch (error) {
    console.error("Failed to load orders", error);
  }
}

// --- Render Functions ---
function renderRestaurants(list) {
  elements.restaurantsGrid.innerHTML = "";
  if (list.length === 0) {
    elements.restaurantsGrid.innerHTML = `<p class="text-dim">No restaurants found.</p>`;
    return;
  }
  
  list.forEach(r => {
    const card = document.createElement("div");
    card.className = "glass-card restaurant-card";
    
    const coverImg = r.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600";
    const logoImg = r.logoUrl || "https://image.similarpng.com/very-thumbnail/2021/09/Good-food-logo-design-on-transparent-background-PNG.png";
    
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img class="card-img" src="${coverImg}" alt="${r.title}">
        <span class="card-badge">${r.time || "9am to 9pm"}</span>
      </div>
      <div class="card-body">
        <h3>${r.title}</h3>
        <p><i class="fa-solid fa-map-pin text-accent"></i> ${r.coords?.address || "Local Cuisine Spot"}</p>
        <div class="card-meta-row">
          <span class="rating-badge"><i class="fa-solid fa-star"></i> ${r.rating || 5}.0</span>
          <span>${r.pickup ? "Pickup Available" : ""} ${r.delivery ? "• Delivery" : ""}</span>
        </div>
      </div>
    `;
    elements.restaurantsGrid.appendChild(card);
  });
}

function renderFoods(list) {
  elements.foodsGrid.innerHTML = "";
  if (list.length === 0) {
    elements.foodsGrid.innerHTML = `<p class="text-dim">No food items found.</p>`;
    return;
  }
  
  list.forEach(f => {
    const card = document.createElement("div");
    card.className = "glass-card food-card";
    
    const foodImg = f.imageUrl || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600";
    
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img class="card-img" src="${foodImg}" alt="${f.title}">
        <span class="card-badge">${f.foodTags || "Tasty"}</span>
      </div>
      <div class="card-body">
        <h3>${f.title}</h3>
        <p>${f.description}</p>
        <div class="card-meta-row">
          <span class="card-price">$${parseFloat(f.price).toFixed(2)}</span>
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${f.id}">Add to Basket <i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
    `;
    elements.foodsGrid.appendChild(card);
  });
  
  // Attach event listener for dynamic add-to-cart buttons
  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const foodId = parseInt(btn.getAttribute("data-id"));
      addToCart(foodId);
    });
  });
}

function renderOrders() {
  elements.ordersContainer.innerHTML = "";
  if (state.orders.length === 0) {
    elements.ordersContainer.innerHTML = `
      <div class="glass-card text-center" style="padding: 40px;">
        <i class="fa-regular fa-folder-open" style="font-size: 40px; color: var(--text-dim); margin-bottom: 15px; display: block;"></i>
        <p class="text-dim">No active orders placed yet. Add items to your cart and place an order!</p>
      </div>`;
    return;
  }
  
  state.orders.forEach(o => {
    const card = document.createElement("div");
    card.className = "glass-card order-row-card";
    
    const foodsList = o.foods.map(item => `${item.title} (x1)`).join(", ");
    const orderDate = new Date(o.createdAt || Date.now()).toLocaleDateString();
    
    card.innerHTML = `
      <div class="order-info">
        <h3>Order #${o.id || Math.floor(Math.random() * 1000)}</h3>
        <p><i class="fa-solid fa-pizza-slice text-accent"></i> ${foodsList}</p>
        <p><i class="fa-regular fa-calendar"></i> Placed on ${orderDate}</p>
      </div>
      <div style="text-align: right;">
        <p class="order-price">$${parseFloat(o.payment).toFixed(2)}</p>
        <span class="order-status status-${(o.status || "preparing").replace(" ", "")}">${o.status || "preparing"}</span>
      </div>
    `;
    elements.ordersContainer.appendChild(card);
  });
}

function populateRestaurantSelect() {
  elements.newFoodRestaurant.innerHTML = "";
  state.restaurants.forEach(r => {
    const option = document.createElement("option");
    option.value = r.id;
    option.textContent = r.title;
    elements.newFoodRestaurant.appendChild(option);
  });
}

// --- Cart Logic ---
function addToCart(foodId) {
  if (!state.token) {
    elements.authModal.classList.remove("hidden");
    return;
  }
  
  const food = state.foods.find(f => f.id === foodId);
  if (food) {
    state.cart.push(food);
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartBadge();
    animateCartButton();
  }
}

function updateCartBadge() {
  elements.cartCount.textContent = state.cart.length;
}

function animateCartButton() {
  elements.cartBtn.style.transform = "scale(1.2)";
  setTimeout(() => {
    elements.cartBtn.style.transform = "scale(1)";
  }, 200);
}

function renderCartItems() {
  elements.cartItemsContainer.innerHTML = "";
  if (state.cart.length === 0) {
    elements.cartItemsContainer.innerHTML = `<p class="text-dim">Your food basket is empty.</p>`;
    elements.cartTotal.textContent = "$0.00";
    return;
  }
  
  let totalSum = 0;
  state.cart.forEach((item, index) => {
    totalSum += parseFloat(item.price);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-details">
        <h4>${item.title}</h4>
        <p>${item.description.substring(0, 45)}...</p>
      </div>
      <div style="display: flex; align-items: center; gap: 15px;">
        <span class="cart-item-price">$${parseFloat(item.price).toFixed(2)}</span>
        <button class="close-btn delete-cart-item" data-index="${index}"><i class="fa-regular fa-trash-can text-error"></i></button>
      </div>
    `;
    elements.cartItemsContainer.appendChild(row);
  });
  
  elements.cartTotal.textContent = `$${totalSum.toFixed(2)}`;
  
  // Attach delete events
  document.querySelectorAll(".delete-cart-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-index"));
      state.cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(state.cart));
      updateCartBadge();
      renderCartItems();
    });
  });
}

// --- View Tab Switcher ---
function switchSection(activeNavId, activeSectionElement) {
  // Reset navigation states
  [elements.navRestaurants, elements.navFoods, elements.navOrders, elements.navProfile].forEach(nav => {
    nav.classList.remove("active");
  });
  document.getElementById(activeNavId).classList.add("active");
  
  // Reset section visibility
  [elements.secRestaurants, elements.secFoods, elements.secOrders, elements.secProfile].forEach(sec => {
    sec.classList.add("hidden");
  });
  activeSectionElement.classList.remove("hidden");
  
  // Load respective tab details
  if (activeNavId === "nav-orders") {
    loadOrders();
  }
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  // Navigation Tabs Switcher
  elements.navRestaurants.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("nav-restaurants", elements.secRestaurants);
  });
  elements.navFoods.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("nav-foods", elements.secFoods);
  });
  elements.navOrders.addEventListener("click", (e) => {
    e.preventDefault();
    if (!state.token) {
      elements.authModal.classList.remove("hidden");
      return;
    }
    switchSection("nav-orders", elements.secOrders);
  });
  elements.navProfile.addEventListener("click", (e) => {
    e.preventDefault();
    if (!state.token) {
      elements.authModal.classList.remove("hidden");
      return;
    }
    switchSection("nav-profile", elements.secProfile);
  });
  
  // Auth Form Modals Toggles
  elements.toggleToRegister.addEventListener("click", () => {
    elements.loginForm.classList.add("hidden");
    elements.registerForm.classList.remove("hidden");
    elements.authTitle.textContent = "Create Account";
    elements.authSubtitle.textContent = "Join BiteSync to get premium food delivery";
  });
  
  elements.toggleToLogin.addEventListener("click", () => {
    elements.registerForm.classList.add("hidden");
    elements.loginForm.classList.remove("hidden");
    elements.authTitle.textContent = "Welcome Back";
    elements.authSubtitle.textContent = "Log in to order delicious meals";
  });
  
  elements.loginTriggerBtn.addEventListener("click", () => {
    elements.authModal.classList.remove("hidden");
  });
  
  // Close modals when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === elements.authModal) {
      elements.authModal.classList.add("hidden");
    }
    if (e.target === elements.cartModal) {
      elements.cartModal.classList.add("hidden");
    }
    if (e.target === elements.createRestModal) {
      elements.createRestModal.classList.add("hidden");
    }
    if (e.target === elements.createFoodModal) {
      elements.createFoodModal.classList.add("hidden");
    }
  });
  
  // Active Cart Overlay
  elements.cartBtn.addEventListener("click", () => {
    renderCartItems();
    elements.cartModal.classList.remove("hidden");
  });
  elements.closeCartBtn.addEventListener("click", () => {
    elements.cartModal.classList.add("hidden");
  });
  
  // Login Controller Submission
  elements.loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    
    try {
      const data = await apiCall("/auth/login", "POST", { email, password });
      state.token = data.token;
      state.user = data.user;
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      updateUserInterface();
      alert("Successfully logged in!");
    } catch (err) {
      console.error(err);
    }
  });
  
  // Registration Controller Submission
  elements.registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userName = document.getElementById("reg-username").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;
    const phone = document.getElementById("reg-phone").value;
    const address = [document.getElementById("reg-address").value];
    const answer = document.getElementById("reg-answer").value;
    
    try {
      const data = await apiCall("/auth/register", "POST", {
        userName,
        email,
        password,
        phone,
        address,
        answer
      });
      alert("Registration successful! Please log in.");
      elements.toggleToLogin.click();
    } catch (err) {
      console.error(err);
    }
  });
  
  // Logout Controller Trigger
  elements.logoutBtn.addEventListener("click", () => {
    state.token = null;
    state.user = null;
    state.cart = [];
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    
    updateUserInterface();
    updateCartBadge();
    switchSection("nav-restaurants", elements.secRestaurants);
    alert("Logged out successfully!");
  });
  
  // Update Profile Settings Form Submission
  elements.profileForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userName = elements.profileUsername.value;
    const phone = elements.profilePhone.value;
    const address = [elements.profileAddress.value];
    
    try {
      const data = await apiCall("/user/updateUser", "PUT", { userName, phone, address });
      alert("Profile updated successfully!");
      // Update local state
      state.user.userName = userName;
      state.user.phone = phone;
      state.user.address = address;
      localStorage.setItem("user", JSON.stringify(state.user));
      updateUserInterface();
    } catch (err) {
      console.error(err);
    }
  });
  
  // Order checkout submission
  elements.checkoutBtn.addEventListener("click", async () => {
    if (state.cart.length === 0) return;
    try {
      const res = await apiCall("/food/placeorder", "POST", { cart: state.cart });
      alert("Order placed successfully!");
      
      // Save order to state locally to render under order history
      state.orders.unshift(res.newOrder);
      state.cart = [];
      localStorage.removeItem("cart");
      
      updateCartBadge();
      elements.cartModal.classList.add("hidden");
      switchSection("nav-orders", elements.secOrders);
    } catch (error) {
      console.error(error);
    }
  });
  
  // Modal Triggers for Admin actions
  elements.createRestBtn.addEventListener("click", () => {
    elements.createRestModal.classList.remove("hidden");
  });
  elements.closeRestModal.addEventListener("click", () => {
    elements.createRestModal.classList.add("hidden");
  });
  
  elements.createFoodBtn.addEventListener("click", () => {
    elements.createFoodModal.classList.remove("hidden");
  });
  elements.closeFoodModal.addEventListener("click", () => {
    elements.createFoodModal.classList.add("hidden");
  });
  
  // Admin Create Restaurant Submission
  elements.createRestForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("new-rest-title").value;
    const imageUrl = document.getElementById("new-rest-img").value;
    const time = document.getElementById("new-rest-time").value;
    const code = document.getElementById("new-rest-code").value;
    const address = document.getElementById("new-rest-address").value;
    
    const body = {
      title,
      imageUrl,
      time,
      code,
      coords: { address }
    };
    
    try {
      await apiCall("/resturant/create", "POST", body);
      alert("Restaurant created!");
      elements.createRestModal.classList.add("hidden");
      elements.createRestForm.reset();
      loadRestaurants();
    } catch (err) {
      console.error(err);
    }
  });
  
  // Admin Create Food Submission
  elements.createFoodForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("new-food-title").value;
    const description = document.getElementById("new-food-desc").value;
    const price = parseFloat(document.getElementById("new-food-price").value);
    const resturnat = elements.newFoodRestaurant.value;
    const imageUrl = document.getElementById("new-food-img").value;
    
    const body = {
      title,
      description,
      price,
      resturnat,
      imageUrl
    };
    
    try {
      await apiCall("/food/create", "POST", body);
      alert("Food Item created!");
      elements.createFoodModal.classList.add("hidden");
      elements.createFoodForm.reset();
      loadFoods();
    } catch (err) {
      console.error(err);
    }
  });
  
  // Search Cuisines & Restaurants Filtering
  elements.searchInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    
    const filteredRestaurants = state.restaurants.filter(r => 
      r.title.toLowerCase().includes(val) || 
      (r.coords?.address && r.coords.address.toLowerCase().includes(val))
    );
    renderRestaurants(filteredRestaurants);
    
    const filteredFoods = state.foods.filter(f => 
      f.title.toLowerCase().includes(val) || 
      f.description.toLowerCase().includes(val) ||
      (f.foodTags && f.foodTags.toLowerCase().includes(val))
    );
    renderFoods(filteredFoods);
  });
}

// Start Client Dashboard
document.addEventListener("DOMContentLoaded", initApp);
