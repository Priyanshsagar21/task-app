// controllers/authController.js
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const makeToken = (user) =>
  jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    global.config.JWT_SECRET,
    { expiresIn: global.config.JWT_EXPIRES }
  );

exports.getRegister = (req, res) => res.render("register");

exports.postRegister = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const newUser = new User({ username, password, role: role || "user" });
    await newUser.save();
    res.redirect("/login");
  } catch (error) {
    if (error.code === 11000) {
      return res.render("register", { error: "Username already taken." });
    }
    res.render("register", { error: "Error creating user." });
  }
};

exports.getLogin = (req, res) => res.render("login");

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password)))
    return res.render("login", { error: "Invalid credentials" });

  const token = makeToken(user);
  res.cookie("token", token, { httpOnly: true });
  res.redirect("/tasks");
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};

