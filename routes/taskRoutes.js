const express = require("express");
const router = express.Router();
const tasks = require("../controllers/taskController");
const { requireAuth } = require("../middleware/auth");

router.get("/", requireAuth, tasks.listTasks);
router.get("/new", requireAuth, tasks.getNewTask);
router.post("/new", requireAuth, tasks.createTask);
router.get("/edit/:id", requireAuth, tasks.getEditTask);
router.post("/edit/:id", requireAuth, tasks.postEditTask);
router.post("/delete/:id", requireAuth, tasks.deleteTask);

module.exports = router;

