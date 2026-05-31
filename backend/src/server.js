require("dotenv").config();

const express = require("express");
const app = express();
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

const authenticate = require('./middlewares/authMiddleware')
const User = require("./models/User");
const Task = require("./models/Task");
const sequelize = require("./config/database");
const authorizeAdmin = require("./middlewares/adminMiddleware");

const taskRoutes = require("./routes/taskRoutes");
app.use('/task',taskRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("server is running");
});

app.get('/profile', authenticate, (req,res) =>{
  res.json({
    message: "protected route",
    user: req.user
  });
});

app.get('/admin', authenticate, authorizeAdmin, (req,res) =>{
  res.json({
    message:"welcome admin"
  })
})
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
