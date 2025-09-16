import { configureStore, createSlice } from "@reduxjs/toolkit";

// Slice for product data
const prodSlice = createSlice({
  name: "products",
  initialState: {
    biryaniItems: [
      { id: 1, name: "Chettinad Biryani", image: "/biriyani images/Chettinad Biryani.png", price: 250, description: "A fiery South Indian biryani cooked with aromatic spices and tender chicken." },
      { id: 2, name: "Hyderabadi Biryani", image: "/biriyani images/Hyderabadi Biryani.png", price: 280, description: "World-famous layered biryani with basmati rice, saffron, and juicy meat." },
      { id: 3, name: "Kashmiri Biryani", image: "/biriyani images/Kashmiri Biryani.png", price: 300, description: "Mildly spiced biryani infused with dry fruits, saffron, and rich flavors." },
      { id: 4, name: "Kolkata Biryani", image: "/biriyani images/Kolkata Biryani.png", price: 270, description: "Light and fragrant biryani with potatoes, a signature of Kolkata’s Nawabi style." },
      { id: 5, name: "Lucknowi (Awadhi) Biryani", image: "/biriyani images/Lucknowi (Awadhi) Biryani.png", price: 290, description: "Dum-cooked biryani with tender meat, saffron, and Lucknow’s royal touch." },
      { id: 6, name: "Malabar (Thalassery) Biryani", image: "/biriyani images/Malabar (Thalassery) Biryani.png", price: 260, description: "Kerala’s special biryani with short-grain rice, spices, and coastal flavors." },
      { id: 7, name: "Mughlai Biryani", image: "/biriyani images/Mughlai Biryani.png", price: 310, description: "Rich Mughlai-style biryani cooked with ghee, nuts, and exotic spices." }
    ],
    nonVegItems: [
      { id: 1, name: "Chicken Curry", image: "/non veg images/Chicken Curry.png", price: 180, description: "A classic Indian chicken curry simmered with onions, tomatoes, and spices." },
      { id: 2, name: "Chicken Kebab", image: "/non veg images/Chicken Kebab.png", price: 220, description: "Juicy marinated chicken skewers grilled to smoky perfection." },
      { id: 3, name: "Chicken Lollipop", image: "/non veg images/Chicken Lollipop.png", price: 200, description: "Crispy fried chicken wings tossed in spicy Indo-Chinese sauce." },
      { id: 4, name: "Chicken Majestic", image: "/non veg images/Chicken Majestic.png", price: 250, description: "Hyderabadi-style fried chicken strips coated in flavorful masala." },
      { id: 5, name: "Chicken Manchurian", image: "/non veg images/Chicken Manchurian.png", price: 230, description: "Crispy chicken balls in tangy Indo-Chinese gravy." },
      { id: 6, name: "Chilli Prawns", image: "/non veg images/Chilli Prawns.png", price: 300, description: "Spicy prawns stir-fried with onions, capsicum, and chili sauce." },
      { id: 7, name: "Egg 65", image: "/non veg images/Egg 65.png", price: 120, description: "South Indian delicacy made with boiled eggs deep fried in spices." },
      { id: 8, name: "Momos", image: "/non veg images/Momos.png", price: 150, description: "Steamed dumplings filled with chicken, served with spicy chutney." },
      { id: 9, name: "Mutton Curry", image: "/non veg images/Mutton Curry.png", price: 350, description: "Slow-cooked tender mutton with rich Indian spices." },
      { id: 10, name: "Tandoori", image: "/non veg images/Tandoori.png", price: 280, description: "Classic tandoori chicken marinated with yogurt and spices, roasted in clay oven." }
    ],
    vegItems: [
      { id: 1, name: "Curd Rice", image: "/veg image/curd rice.png", price: 80, description: "Comfort food made with rice, curd, and a tempering of spices." },
      { id: 2, name: "Dal Tadka", image: "/veg image/Dal tadka.png", price: 90, description: "Yellow lentils cooked and tempered with garlic, cumin, and ghee." },
      { id: 3, name: "Gobi Manchurian", image: "/veg image/Gobi manchurian.png", price: 120, description: "Crispy cauliflower tossed in Indo-Chinese Manchurian sauce." },
      { id: 4, name: "Gujarati Kadhi", image: "/veg image/Gujarati kadhi.png", price: 100, description: "Sweet and tangy yogurt-based curry from Gujarat." },
      { id: 5, name: "Malai Kofta", image: "/veg image/Malai kofta.png", price: 150, description: "Creamy curry with fried potato-paneer balls simmered in rich gravy." },
      { id: 6, name: "Masala Vada", image: "/veg image/Masala vada.png", price: 70, description: "Crispy deep-fried fritters made with chana dal and spices." },
      { id: 7, name: "Matar Mushroom", image: "/veg image/Matar mushroom.png", price: 140, description: "North Indian curry made with peas and mushrooms in tomato gravy." },
      { id: 8, name: "Palak Paneer", image: "/veg image/Palak paneer.png", price: 160, description: "Paneer cubes cooked in smooth spinach-based curry." },
      { id: 9, name: "Pappu Charu", image: "/veg image/Pappu charu.png", price: 90, description: "Andhra-style tangy lentil stew with tamarind." },
      { id: 10, name: "Pav Bhaji", image: "/veg image/Pav bhaji.png", price: 100, description: "Mumbai street food made with mashed spiced vegetables and buttered pav." },
      { id: 11, name: "Pulihora", image: "/veg image/Pulihora.png", price: 80, description: "South Indian tamarind rice seasoned with curry leaves and chilies." },
      { id: 12, name: "Rajma Chawal", image: "/veg image/rajma chawal.png", price: 120, description: "Red kidney beans curry served with steamed rice." },
      { id: 13, name: "Shahi Paneer", image: "/veg image/shahi paneer.png", price: 170, description: "Royal Mughlai curry made with paneer, cream, and nuts." },
      { id: 14, name: "Tomato Gojju", image: "/veg image/Tomato gojju.png", price: 90, description: "Tangy South Indian tomato curry with jaggery and spices." }
    ],
    milkshakeItems: [
      { id: 1, name: "Almond-Pista Milkshake", image: "/milkshakes images/Almond-Pista Milkshake.png", price: 120, description: "A nutty blend of almonds, pista, and chilled milk." },
      { id: 2, name: "Banana Khajur Milkshake", image: "/milkshakes images/Banana Khajur Milkshake.png", price: 110, description: "Banana and dates blended into a naturally sweet milkshake." },
      { id: 3, name: "Banana Milkshake", image: "/milkshakes images/Banana Milkshake.png", price: 100, description: "Classic banana milkshake rich in flavor and nutrition." },
      { id: 4, name: "Banana-Nut Milkshake", image: "/milkshakes images/Banana-Nut Milkshake.png", price: 115, description: "Banana milkshake enriched with crunchy nuts." },
      { id: 5, name: "Butterscotch Milkshake", image: "/milkshakes images/Butterscotch Milkshake.png", price: 130, description: "Creamy milkshake with butterscotch crunch." },
      { id: 6, name: "Cherry-Vanilla Milkshake", image: "/milkshakes images/Cherry-Vanilla Milkshake.png", price: 125, description: "Refreshing mix of cherries and vanilla ice cream." },
      { id: 7, name: "Chikoo Milkshake", image: "/milkshakes images/Chikoo Milkshake.png", price: 110, description: "Sweet chikoo blended into a chilled milkshake." },
      { id: 8, name: "Chocolate Milkshake", image: "/milkshakes images/Chocolate Milkshake.png", price: 140, description: "Thick and creamy shake made with chocolate ice cream." },
      { id: 9, name: "Chocolate-Banana Milkshake", image: "/milkshakes images/Chocolate-Banana Milkshake.png", price: 145, description: "Blend of chocolate and banana for a tasty treat." },
      { id: 10, name: "Chocolate-Cashew Milkshake", image: "/milkshakes images/Chocolate-Cashew Milkshake.png", price: 150, description: "Chocolate shake with crunchy cashew bits." },
      { id: 11, name: "Chocolate-Strawberry Milkshake", image: "/milkshakes images/Chocolate-Strawberry Milkshake.png", price: 150, description: "Blend of chocolate and strawberry in one milkshake." },
      { id: 12, name: "Chocolate–Peanut Butter Milkshake", image: "/milkshakes images/Chocolate–Peanut Butter Milkshake.png", price: 160, description: "Creamy peanut butter blended with chocolate." },
      { id: 13, name: "Cookies and Cream Milkshake", image: "/milkshakes images/Cookies and Cream Milkshake.png", price: 155, description: "Oreo cookies crushed into vanilla milkshake." },
      { id: 14, name: "Mango Milkshake", image: "/milkshakes images/Mango Milkshake.png", price: 120, description: "Refreshing shake made with ripe mangoes." },
      { id: 15, name: "Mixed Berry Milkshake", image: "/milkshakes images/Mixed Berry Milkshake.png", price: 135, description: "Strawberries, blueberries, and raspberries in a shake." },
      { id: 16, name: "Mocha Milkshake", image: "/milkshakes images/Mocha Milkshake.png", price: 140, description: "Coffee and chocolate blended into a chilled shake." },
      { id: 17, name: "Mocha-Hazelnut Milkshake", image: "/milkshakes images/Mocha-Hazelnut Milkshake.png", price: 150, description: "Hazelnut and mocha combination for nutty lovers." },
      { id: 18, name: "Nutella Milkshake", image: "/milkshakes images/Nutella Milkshake.png", price: 160, description: "Thick shake made with Nutella spread." },
      { id: 19, name: "Strawberry Milkshake", image: "/milkshakes images/Strawberry Milkshake.png", price: 120, description: "Classic strawberry milkshake with ice cream." },
      { id: 20, name: "Vanilla Milkshake", image: "/milkshakes images/Vanilla Milkshake.png", price: 110, description: "Classic vanilla milkshake for simple taste." }
    ],
    drinkItems: [
      { id: 1, name: "7up", image: "/Drinks images/7up.png", price: 40, description: "Refreshing lemon-lime soda." },
      { id: 2, name: "Coca-Cola", image: "/Drinks images/Coca-cola .png", price: 45, description: "The world’s favorite cola drink." },
      { id: 3, name: "Fanta", image: "/Drinks images/Fanta.png", price: 40, description: "Orange-flavored fizzy soft drink." },
      { id: 4, name: "Monster", image: "/Drinks images/monster.png", price: 120, description: "Energy drink with a bold, strong taste." },
      { id: 5, name: "Pepsi", image: "/Drinks images/Pepsi.png", price: 45, description: "Refreshing cola with a sweet, fizzy kick." },
      { id: 6, name: "Red Bull", image: "/Drinks images/Red bull.png", price: 150, description: "Popular energy drink that gives you wings." },
      { id: 7, name: "Sprite", image: "/Drinks images/Sprite.png", price: 40, description: "Crisp, refreshing lemon-lime soda." }
    ],
    icecreamItems: [
      { id: 1, name: "Belgian Chocolate", image: "/icecreams images/Belgian Chocolate.png", price: 80, description: "Rich Belgian chocolate ice cream for true chocoholics." },
      { id: 2, name: "Coffee", image: "/icecreams images/Coffee.png", price: 70, description: "Creamy ice cream infused with roasted coffee flavor." },
      { id: 3, name: "Dark Chocolate", image: "/icecreams images/Dark Chocolate.png", price: 90, description: "Intense dark chocolate flavor for dessert lovers." },
      { id: 4, name: "Mexican Vanilla", image: "/icecreams images/Mexican Vanilla.png", price: 85, description: "Vanilla ice cream with a hint of Mexican spice." },
      { id: 5, name: "OREO®", image: "/icecreams images/OREO.png", price: 95, description: "Vanilla ice cream with crunchy Oreo cookie chunks." },
      { id: 6, name: "Strawberry", image: "/icecreams images/Strawberry.png", price: 75, description: "Fresh strawberry ice cream with fruity flavor." },
      { id: 7, name: "Texas Dirt Cake", image: "/icecreams images/Texas Dirt Cake.png", price: 110, description: "Chocolate ice cream topped with cookie crumble." },
      { id: 8, name: "The Flight Bite", image: "/icecreams images/The Flight Bite.png", price: 120, description: "Exclusive special flavor with nutty crunch." },
      { id: 9, name: "Zilker Mint Chip", image: "/icecreams images/Zilker Mint Chip.png", price: 95, description: "Minty fresh ice cream with chocolate chips." }
    ]
  },
  reducers: {}
});

// Slice for cart
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: []
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(
        (i) => i.id === item.id && i.category === item.category
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) =>
          !(item.id === action.payload.id && item.category === action.payload.category)
      );
    },
    clearCart: (state) => {
      state.items = [];
    },
    updateQuantity: (state, action) => {
      const { id, category, quantity } = action.payload;
      const item = state.items.find(
        (i) => i.id === id && i.category === category
      );
      if (item && quantity >= 1) {
        item.quantity = quantity;
      }
    }
  }
});

const store = configureStore({
  reducer: {
    products: prodSlice.reducer,
    cart: cartSlice.reducer
  }
});

export const { addToCart, removeFromCart, clearCart, updateQuantity } = cartSlice.actions;
export default store;