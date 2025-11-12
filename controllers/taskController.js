// controllers/taskController.js
const Task = require("../models/Task");
const User = require("../models/User");
const Category = require("../models/Category");

exports.listTasks = async (req, res) => {
  const showAll = req.query.all === "1";
  const tasks =
    req.user.role === "admin" && showAll
      ? await Task.find().populate("user category").lean()
      : await Task.find({ user: req.user.id }).populate("category").lean();
  const categories = await Category.find().lean();
  res.render("taskList", { tasks, categories });
};

exports.getNewTask = async (req, res) => {
  const categories = await Category.find().lean();
  res.render("taskForm", { task: null, categories });
};

exports.createTask = async (req, res) => {
  const { title, description, category } = req.body;
  const task = new Task({ title, description, category: category || null, user: req.user.id });
  await task.save();
  await User.findByIdAndUpdate(req.user.id, { $push: { tasks: task._id } });
  res.redirect("/tasks");
};

exports.getEditTask = async (req, res) => {
  const task = await Task.findById(req.params.id).lean();
  if (!task) return res.redirect("/tasks");
  if (req.user.role !== "admin" && task.user.toString() !== req.user.id)
    return res.status(403).send("Not allowed");
  const categories = await Category.find().lean();
  res.render("taskForm", { task, categories });
};

exports.postEditTask = async (req, res) => {
  const { title, description, status, category } = req.body;
  const task = await Task.findById(req.params.id);
  if (!task) return res.redirect("/tasks");
  if (req.user.role !== "admin" && task.user.toString() !== req.user.id)
    return res.status(403).send("Not allowed");
  Object.assign(task, { title, description, status, category });
  await task.save();
  res.redirect("/tasks");
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.redirect("/tasks");
  if (req.user.role !== "admin" && task.user.toString() !== req.user.id)
    return res.status(403).send("Not allowed");
  await Task.findByIdAndDelete(req.params.id);
  await User.findByIdAndUpdate(task.user, { $pull: { tasks: task._id } });
  res.redirect("/tasks");
};
