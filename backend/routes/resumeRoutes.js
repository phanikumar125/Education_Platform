const express = require("express");

const { createResume, getResumes, updateResume, deleteResume } = require("../controllers/resumeController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createResume);

router.get("/", protect, getResumes);

router.put("/:id", protect, updateResume);

router.delete("/:id", protect, deleteResume);

module.exports = router;