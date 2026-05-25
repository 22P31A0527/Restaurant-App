const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Resturant = sequelize.define(
  "Resturant",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    foods: {
      type: DataTypes.JSON, // Stores array of foods
      allowNull: true,
    },
    time: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    pickup: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    delivery: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isOpen: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    logoUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    rating: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
      validate: {
        min: 1,
        max: 5,
      },
    },
    ratingCount: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    coords: {
      type: DataTypes.JSON, // Stores address, latitude, longitude coords object
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "Resturants", // Preserving original naming
  }
);

module.exports = Resturant;
