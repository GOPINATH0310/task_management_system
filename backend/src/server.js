const express = require("express");
const app = express();
const User = require("./models/User");
const Task = require("./models/Task");
const sequelize = require("./config/database");

require("dotenv").config();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("server is running");
});

sequelize
  .authenticate()
  .then(() => {
    console.log("db connected");

    return sequelize.sync();
  })
  .then(() => {
    console.log("table created");

    app.listen(PORT, () => {
      console.log(`port running on ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(`db connection failed: ${error}`);
  });
