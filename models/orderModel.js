const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    foods: {
      type: DataTypes.JSON, // Stores cart foods
      allowNull: true,
    },
    payment: {
      type: DataTypes.JSON, // Stores total payment amount or payment details
      allowNull: true,
    },
    buyer: {
      type: DataTypes.STRING, // User ID reference
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("preparing", "prepare", "on the way", "deliverd"),
      defaultValue: "preparing",
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: "Orders", // Preserving original naming
  }
);

module.exports = Order;
