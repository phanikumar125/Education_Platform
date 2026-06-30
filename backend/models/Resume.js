const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      default: "My Resume",
    },

    personalInfo: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      summary: String,
    },

    skills: [String],

    education: [
      {
        college: String,
        degree: String,
        year: String,
      },
    ],

    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);