const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const Resturant = require("../models/resturantModel");
const Food = require("../models/foodModal");

const seedDatabase = async () => {
  try {
    // 1. Seed Admin User if no users exist
    const userCount = await User.count();
    if (userCount === 0) {
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = await bcrypt.hash("admin123", salt);
      
      await User.create({
        userName: "Admin Manager",
        email: "admin@example.com",
        password: hashedPassword,
        address: ["789 Admin Blvd, Suite 100"],
        phone: "9998887776",
        usertype: "admin",
        answer: "admin"
      });
      console.log("Seeded default Admin User: admin@example.com / admin123".bgYellow.black);
    }

    // 2. Seed Restaurants if none exist
    const restCount = await Resturant.count();
    if (restCount === 0) {
      const pizzaHut = await Resturant.create({
        title: "Pizza Hut Express",
        imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600",
        foods: [],
        time: "10am to 10pm",
        pickup: true,
        delivery: true,
        isOpen: true,
        logoUrl: "https://image.similarpng.com/very-thumbnail/2021/09/Good-food-logo-design-on-transparent-background-PNG.png",
        rating: 5,
        ratingCount: "120",
        code: "PH001",
        coords: { address: "Mumbai Main Market, India" }
      });

      const burgerKing = await Resturant.create({
        title: "Burger King Gourmet",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
        foods: [],
        time: "9am to 11pm",
        pickup: true,
        delivery: true,
        isOpen: true,
        logoUrl: "https://w1.pngwing.com/pngs/264/707/png-transparent-burger-logo-burger-king-hamburger-milkshake-fast-food-restaurant-yellow.png",
        rating: 4,
        ratingCount: "85",
        code: "BK002",
        coords: { address: "Bandra West, Mumbai" }
      });

      console.log("Seeded default Restaurants.".bgYellow.black);

      // 3. Seed Foods associated with the created restaurants
      const foodCount = await Food.count();
      if (foodCount === 0) {
        await Food.create({
          title: "Chicken Pepperoni Pizza",
          description: "Loaded with double chicken pepperoni, mozzarella cheese, and signature tomato sauce.",
          price: 12.99,
          imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=600",
          foodTags: "Pizza, Chicken, Cheese",
          catgeory: "Pizza",
          code: "PIZ001",
          isAvailabe: true,
          resturnat: pizzaHut.id.toString(),
          rating: 5,
          ratingCount: "40"
        });

        await Food.create({
          title: "Double Whooper Cheese Burger",
          description: "Flame-grilled double beef patties, melted American cheese, lettuce, pickles, and classic mayo.",
          price: 8.49,
          imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
          foodTags: "Burger, Beef, FastFood",
          catgeory: "Burger",
          code: "BUR001",
          isAvailabe: true,
          resturnat: burgerKing.id.toString(),
          rating: 4,
          ratingCount: "50"
        });

        console.log("Seeded default Food Menu Items.".bgYellow.black);
      }
    }
  } catch (error) {
    console.error("Database Seeding Error:", error);
  }
};

module.exports = seedDatabase;
