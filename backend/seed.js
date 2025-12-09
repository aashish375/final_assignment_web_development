import mongoose from "mongoose";
import dotenv from "dotenv";
import Restaurant from "./models/Restaurant.js";
import MenuItem from "./models/MenuItem.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
  try {
    // Clear existing data
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});

    // Sample restaurants
    const restaurants = [
      { name: "The Spice House", description: "Cozy place with best spices and curries.", location: "123 Curry Street, Flavor Town", image: "https://scontent-hel3-1.xx.fbcdn.net/v/t1.6435-9/66800791_2328511637185734_5639841867001495552_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jnlX-7--IZIQ7kNvwHb16c7&_nc_oc=AdnnQ-1AKEQ0lQNjIgjIrFLND6EHzbPpetFaKwDm-Ysk-lDTBLfgU6RZ-ars_iN0X2440gSatKCDEJ968SZ6pa2n&_nc_zt=23&_nc_ht=scontent-hel3-1.xx&_nc_gid=gy2fgXD9uwRwguYB0rdUMw&oh=00_AflPMSwzflG_9w6pPzzelbSnUXz2OKlMw4Ps6EnCsnx_dA&oe=695F8976" },
      { name: "Ocean's Delight", description: "Fresh seafood and ocean vibes.", location: "456 Sea Street, Beach City", image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/261178208.jpg?k=c1f1a32ddba7e5033973aa91fff7de13b07ace7e056820b0e461fbb2f22416ff&o=" },
      { name: "Pasta Paradise", description: "Italian pasta and pizza specialties.", location: "789 Pasta Ave, Little Italy", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/50/e2/b3/khong-gian-t-ng-tr-t.jpg?w=1100&h=600&s=1" },
      { name: "Burger Company", description: "Delicious burgers and fries.", location: "321 Burger Lane, Food Town", image: "https://i0.wp.com/bwretailworld.com/wp-content/uploads/2023/07/Untitled-design-13-2.png?resize=1280%2C700&ssl=1" },
      { name: "Vegan Vibes", description: "Healthy and tasty vegan meals.", location: "654 Green Street, Plant City", image: "https://www.creativefabrica.com/wp-content/uploads/2021/09/20/Vegan-Vibes-Fonts-17570045-1-1-580x387.jpg" }
    ];

    const savedRestaurants = await Restaurant.insertMany(restaurants);

    // Sample menu items
    const menuItems = [
      { name: "Chicken Curry", description: "Spicy chicken curry with herbs", price: 12.5, restaurantId: savedRestaurants[0]._id },
      { name: "Paneer Masala", description: "Cheesy paneer curry", price: 10.0, restaurantId: savedRestaurants[0]._id },
      { name: "Grilled Salmon", description: "Fresh grilled salmon with lemon", price: 15.0, restaurantId: savedRestaurants[1]._id },
      { name: "Shrimp Pasta", description: "Pasta with fresh shrimp", price: 14.0, restaurantId: savedRestaurants[1]._id },
      { name: "Spaghetti Carbonara", description: "Classic Italian pasta", price: 11.0, restaurantId: savedRestaurants[2]._id },
      { name: "Margherita Pizza", description: "Traditional Italian pizza", price: 9.0, restaurantId: savedRestaurants[2]._id },
      { name: "Cheeseburger", description: "Juicy cheeseburger with fries", price: 8.5, restaurantId: savedRestaurants[3]._id },
      { name: "Veggie Burger", description: "Delicious veggie burger", price: 7.5, restaurantId: savedRestaurants[3]._id },
      { name: "Vegan Salad Bowl", description: "Fresh vegetables and quinoa", price: 9.5, restaurantId: savedRestaurants[4]._id },
      { name: "Tofu Stir Fry", description: "Tofu with veggies in soy sauce", price: 10.0, restaurantId: savedRestaurants[4]._id }
    ];

    await MenuItem.insertMany(menuItems);

    console.log("Sample data created successfully!");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
};

seedData();
