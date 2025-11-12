
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/task-app-test");
    console.log(" mongo Connected successfully");
  } catch (error) {
    console.error(" db error to connect:", error);
  }
};

module.exports = connectDB;
