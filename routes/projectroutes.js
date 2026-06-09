const express = require("express");
const router = express.Router();

const Project = require("../models/project");

router.get("/", async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
});

router.post("/", async (req, res) => {
    const project = await Project.create(req.body);
    res.json(project);
});

module.exports = router;