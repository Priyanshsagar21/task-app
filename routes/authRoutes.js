const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const { requireAuth, redirectIfAuth } = require("../middleware/auth");

router.get("/register", redirectIfAuth, auth.getRegister);
router.post("/register", auth.postRegister);
router.get("/login", redirectIfAuth, auth.getLogin);
router.post("/login", auth.postLogin);
router.get("/logout", requireAuth, auth.logout);

module.exports = router;
