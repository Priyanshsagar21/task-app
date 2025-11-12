const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const { attachUser } = require("./middleware/auth");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

// we dont use .env file we create global config
global.config = {
  JWT_SECRET: "my_secret_key",
  JWT_EXPIRES: "1d",
};

// middleware setup for app use
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());
app.use(attachUser);

// routes for app

app.use("/", authRoutes);
app.use("/tasks", taskRoutes);
app.use("/categories", categoryRoutes);

// defual page
app.get("/", (req, res) => res.redirect("/tasks"));

module.exports = app;
// this app we use in server.js

