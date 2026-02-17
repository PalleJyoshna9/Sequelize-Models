const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();
app.use(express.json());

// ✅ Correct Sequelize Connection
const sequelize = new Sequelize("company_db", "root", "9JY@7oShN$", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

// ✅ Test Database Connection
sequelize.authenticate()
  .then(() => console.log("✅ Database connected successfully"))
  .catch(err => console.error("❌ Connection error:", err));

// ✅ Define Model Directly Here (Simple Version)
const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true
  }
});

// ✅ Sync Database
sequelize.sync()
  .then(() => console.log("✅ Table created successfully"))
  .catch(err => console.log(err));

// Route
app.get("/", (req, res) => {
  res.send("Sequelize Model Working");
});

// Start Server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
