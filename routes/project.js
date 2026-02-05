const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

router.get("/", async (req, res, next) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, owner, status, budget } = req.body;

    if (!name || !owner || !status || !budget) {
      return res.status(400).json({ message: "All fields required" });
    }

    const project = new Project({ name, owner, status, budget });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
