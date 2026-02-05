const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: String, required: true },
  status: { type: String, required: true },
  budget: { type: Number, required: true }
});

module.exports = mongoose.model("Project", ProjectSchema);
