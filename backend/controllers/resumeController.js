const Resume = require("../models/Resume");

const createResume = async (req, res) => {
  try {
    const resume = await Resume.create({
      userId: req.user._id,

      personalInfo: req.body.personalInfo,

      skills: req.body.skills,

      education: req.body.education,

      projects: req.body.projects,
    });

    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.user._id,
    });

    res.status(200).json(resumes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    if (
      resume.userId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    const updatedResume =
      await Resume.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json(updatedResume);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    await resume.deleteOne();

    res.status(200).json({
      message: "Resume Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createResume,
  getResumes,
  updateResume,
  deleteResume,
};