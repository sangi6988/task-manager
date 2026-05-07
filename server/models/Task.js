const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: {
    type: Boolean,
    default: false,
  },
  userId: mongoose.Schema.Types.ObjectId,
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);