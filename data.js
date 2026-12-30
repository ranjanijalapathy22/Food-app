
const categories = [
  { id: 'All', name: 'All', icon: 'utensils' },
  {
    id: 'Pizza',
    name: 'Pizza',
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'Burger',
    name: 'Burger',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'Biryani',
    name: 'Biryani',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'Healthy',
    name: 'Healthy',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'Desserts',
    name: 'Desserts',
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&q=80'
  }
];

const menuItems = [
  {
    id: 1,
    restaurant: "Domino's Pizza",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.6,
    reviews: "8.2k",
    time: "30-40 min",
    isVeg: true,
    desc: "Classic cheese pizza topped with fresh tomatoes, mozzarella, and aromatic herbs.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    restaurant: "McDonald's",
    name: "Classic Burger",
    category: "Burger",
    price: 149,
    rating: 4.4,
    reviews: "10k+",
    time: "25-35 min",
    isVeg: false,
    desc: "Juicy grilled patty with crisp lettuce, cheddar cheese, pickles, and signature sauce.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    restaurant: "KFC",
    name: "Crispy Chicken Bucket",
    category: "Burger",
    price: 399,
    rating: 4.6,
    reviews: "8k+",
    time: "30-45 min",
    isVeg: false,
    desc: "Signature crunchy fried chicken pieces seasoned with 11 secret herbs and spices.",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    restaurant: "Pizza Hut",
    name: "Pepperoni Feast",
    category: "Pizza",
    price: 349,
    rating: 4.3,
    reviews: "7k+",
    time: "30-40 min",
    isVeg: false,
    desc: "Loaded with spicy pepperoni slices and rich melted mozzarella on a golden crust.",
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    restaurant: "Little Italy",
    name: "Hyderabadi Veg Biryani",
    category: "Biryani",
    price: 279,
    rating: 4.5,
    reviews: "5k+",
    time: "25-35 min",
    isVeg: true,
    desc: "Fragrant basmati rice slow-cooked with saffron, garden vegetables, and whole spices.",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    restaurant: "Green Bowl",
    name: "Avocado Quinoa Salad",
    category: "Healthy",
    price: 229,
    rating: 4.8,
    reviews: "2.1k",
    time: "20-30 min",
    isVeg: true,
    desc: "Fresh avocado, cherry tomatoes, cucumber, and protein-rich quinoa with citrus dressing.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  }
];
