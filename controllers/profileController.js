import StudentProfile from "../models/StudentProfile.js";
import TutorProfile from "../models/TutorProfile.js";
import User from "../models/User.js";

// Student profile controllers
// Create student profile
export const createStudentProfile = async (req, res) => {
  try {
    const {
      bio,
      preferredSubjects,
      preferredLanguage,
      timezone,
      learningGoals,
      preferences,
    } = req.body;

    // 1️⃣ Validate input
    if (
      !bio ||
      !preferredSubjects ||
      !preferredLanguage ||
      !timezone ||
      !learningGoals ||
      !preferences
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
        data: null,
      });
    }

    // 2️⃣ Check existing user
    const email = req.user.email;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    // 3️⃣ Check existing student profile
    const existingStudent = await StudentProfile.findOne({ user: user._id });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student profile already exists",
        data: null,
      });
    }

    // 3️⃣ Create student profile
    const newStudent = await StudentProfile.create({
      user: user._id,
      bio,
      preferredSubjects,
      preferredLanguage,
      timezone,
      learningGoals,
      preferences,
    });

    user.isProfileCompleted = true;
    await user.save();

    return res.status(201).json({
      success: true,
      message: "Student profile created successfully",
      data: {
        id: newStudent._id,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create student profile. Please try again later",
      data: null,
    });
  }
};

export const getStudentProfile = async (req, res) => {
  try {
    const email = req.user.email;
    // 1️⃣ Validate input
    const user = await User.findOne({ email });
    // 2️⃣ Check existing user
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    // 3️⃣ Get student profile
    const student = await StudentProfile.findOne({ user: user._id }).populate(
      "user",
    );

    return res.status(200).json({
      success: true,
      message: "Student profile fetched successfully",
      data: {
        student,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch student profile. Please try again later",
      data: null,
    });
  }
};

export const updateStudentProfile = async (req, res) => {
  try {
    const {
      bio,
      preferredSubjects,
      preferredLanguage,
      timezone,
      learningGoals,
      preferences,
    } = req.body;

    const email = req.user.email;
    // 1️⃣ Validate input
    const user = await User.findOne({ email });
    // 2️⃣ Check existing user
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    // 3️⃣ Update student profile
    const student = await StudentProfile.findOne({ user: user._id });
    // 4️⃣ Check existing student profile
    if (!student) {
      return res.status(400).json({
        success: false,
        message: "Student profile not found",
        data: null,
      });
    }
    // 5️⃣ Update student profile
    if (bio) {
      student.bio = bio;
    }
    if (preferredSubjects) {
      student.preferredSubjects = preferredSubjects;
    }
    if (preferredLanguage) {
      student.preferredLanguage = preferredLanguage;
    }
    if (timezone) {
      student.timezone = timezone;
    }
    if (learningGoals) {
      student.learningGoals = learningGoals;
    }
    if (preferences) {
      student.preferences = preferences;
    }

    await student.save();

    return res.status(200).json({
      success: true,
      message: "Student profile updated successfully",
      data: {
        student,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update student profile. Please try again later",
      data: null,
    });
  }
};

export const deleteStudentProfile = async (req, res) => {
  try {
    const email = req.user.email;
    // 1️⃣ Validate input
    const user = await User.findOne({ email });
    // 2️⃣ Check existing user
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    // 3️⃣ Delete student profile
    await StudentProfile.findOneAndDelete({ user: user._id });

    // 4️⃣ Update user
    user.isProfileCompleted = false;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Student profile deleted successfully",
      data: null,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete student profile. Please try again later",
      data: null,
    });
  }
};

// Tutor profile controllers

// Create tutor profile
export const createTutorProfile = async (req, res) => {
  try {
    const {
      headline,
      bio,
      subjects,
      qualifications,
      experience,
      hourlyRate,
      languages,
      timezone,
    } = req.body;

    // 1️⃣ Validate input
    if (
      !bio ||
      !subjects ||
      !qualifications ||
      !experience ||
      !hourlyRate ||
      !languages ||
      !timezone
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
        data: null,
      });
    }

    // 2️⃣ Check existing tutor profile
    const oldTutor = await TutorProfile.findOne({ user: req.user._id });
    if (oldTutor) {
      return res.status(400).json({
        success: false,
        message: "Tutor profile already exists",
        data: null,
      });
    }

    // 3️⃣ Create tutor profile
    const newTutor = await TutorProfile.create({
      user: req.user._id,
      headline,
      bio,
      subjects,
      qualifications,
      experienceInYears: experience,
      hourlyRate,
      languages,
      timezone,
    });

    req.user.isProfileCompleted = true;
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: "Tutor profile created successfully",
      data: {
        tutor: newTutor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create tutor profile. Please try again later",
      data: null,
    });
  }
};

// Get tutor profile
export const getTutorProfile = async (req, res) => {
  try {
    const email = req.user.email;
    // 1️⃣ Validate input
    const user = await User.findOne({ email });
    // 2️⃣ Check existing user
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    // 3️⃣ Get tutor profile
    const tutor = await TutorProfile.findOne({ user: user._id });
    // 4️⃣ Check existing tutor profile
    if (!tutor) {
      return res.status(400).json({
        success: false,
        message: "Tutor profile not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tutor profile fetched successfully",
      data: {
        tutor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch tutor profile. Please try again later",
      data: null,
    });
  }
};

// Update tutor profile
export const updateTutorProfile = async (req, res) => {
  try {
    const {
      headline,
      bio,
      subjects,
      qualifications,
      experience,
      hourlyRate,
      languages,
      timezone,
    } = req.body;

    // 1️⃣ Validate input
    if (
      !headline ||
      !bio ||
      !subjects ||
      !qualifications ||
      !experience ||
      !hourlyRate ||
      !languages ||
      !timezone
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
        data: null,
      });
    }

    // 2️⃣ Check existing tutor profile
    const oldTutor = await TutorProfile.findOne({ user: req.user._id });
    if (!oldTutor) {
      return res.status(400).json({
        success: false,
        message: "Tutor profile not found",
        data: null,
      });
    }

    // 3️⃣ Update tutor profile
    const updatedTutor = await TutorProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        headline,
        bio,
        subjects,
        qualifications,
        experience,
        hourlyRate,
        languages,
        timezone,
      },
      { new: true },
    );

    return res.status(200).json({
      success: true,
      message: "Tutor profile updated successfully",
      data: {
        tutor: updatedTutor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update tutor profile. Please try again later",
      data: null,
    });
  }
};

// Delete tutor profile
export const deleteTutorProfile = async (req, res) => {
  try {
    // 1️⃣ Check existing tutor profile
    const oldTutor = await TutorProfile.findOne({ user: req.user._id });
    if (!oldTutor) {
      return res.status(400).json({
        success: false,
        message: "Tutor profile not found",
        data: null,
      });
    }

    // 2️⃣ Delete tutor profile
    await TutorProfile.findOneAndDelete({ user: req.user._id });

    req.user.isProfileCompleted = false;
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: "Tutor profile deleted successfully",
      data: null,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete tutor profile. Please try again later",
      data: null,
    });
  }
};
