const categories = [
  {
    name: "Pizza",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Burger",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Biryani",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Healthy",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Desserts",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=200&q=80"
  }
];

const topRestaurants = [
  {
    name: "Domino's Pizza",
    rating: "4.5",
    reviews: "12k+",
    time: "30-40 min",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "McDonald's",
    rating: "4.4",
    reviews: "10k+",
    time: "25-35 min",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "KFC",
    rating: "4.6",
    reviews: "8k+",
    time: "30-45 min",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80"
  }
];

// Render Popular Categories
const categoriesGrid = document.getElementById("categories-grid");
categoriesGrid.innerHTML = categories
  .map(
    (cat) => `
    <a href="restaurants.html?category=${encodeURIComponent(cat.name)}" class="category-card">
      <img src="${cat.img}" alt="${cat.name}" />
      <span>${cat.name}</span>
    </a>
  `
  )
  .join("");

// Render Top Restaurants
const restaurantsGrid = document.getElementById("top-restaurants-grid");
restaurantsGrid.innerHTML = topRestaurants
  .map(
    (res) => `
    <a href="restaurants.html" class="restaurant-card">
      <img src="${res.img}" alt="${res.name}" />
      <div class="restaurant-info">
        <h3>${res.name}</h3>
        <div class="restaurant-meta">
          <span class="rating">⭐ ${res.rating} (${res.reviews})</span>
          <span>${res.time}</span>
        </div>
      </div>
    </a>
  `
  )
  .join("");

// Handle Search Submit
document.getElementById("home-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const query = document.getElementById("home-search-input").value.trim();
  if (query) {
    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
  } else {
    window.location.href = "restaurants.html";
  }
});

// Update Cart Badge from localStorage
const savedCart = JSON.parse(localStorage.getItem("cravio_cart")) || [];
const totalItems = savedCart.reduce((sum, item) => sum + item.qty, 0);
document.getElementById("cart-count").textContent = totalItems;

// Initialize Lucide Icons
lucide.createIcons();
