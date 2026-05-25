require("dotenv").config();
const { Sequelize } = require("sequelize");
const colors = require("colors");


const sequelize = new Sequelize(
  process.env.DB_NAME || "restaurant",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "root",
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false, // Turn off sql query logs in terminal
  }
);

// DB connection function
const connectDb = async () => {
  try {
    await sequelize.authenticate();
    console.log(`Connected To MySQL Database Successfully.`.bgCyan.white);
    
    // Sync all models (create tables automatically if they don't exist)
    await sequelize.sync({ alter: true });
    console.log(`Database models synchronized.`.bgWhite.black);
    
    // Seed default database values if empty
    const seedDatabase = require("./seeder");
    await seedDatabase();
  } catch (error) {
    console.log("MySQL Connection Error", error);
  }
};

module.exports = connectDb;
module.exports.sequelize = sequelize;
