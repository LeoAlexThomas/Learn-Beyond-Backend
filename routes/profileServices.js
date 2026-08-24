import express from "express";
import {
  createStudentProfile,
  createTutorProfile,
  deleteStudentProfile,
  deleteTutorProfile,
  getStudentProfile,
  getTutorProfile,
  updateStudentProfile,
  updateTutorProfile,
} from "../controllers/profileController.js";
import {
  authMiddleware,
  studentAuthMiddleware,
  tutorAuthMiddleware,
} from "../middleware/AuthMiddleware.js";

const router = express.Router();

// Student profile routes
router.post(
  "/student/create",
  authMiddleware,
  studentAuthMiddleware,
  createStudentProfile,
);
router.get(
  "/student",
  authMiddleware,
  studentAuthMiddleware,
  getStudentProfile,
);
router.put(
  "/student/update",
  authMiddleware,
  studentAuthMiddleware,
  updateStudentProfile,
);
router.delete(
  "/student/delete",
  authMiddleware,
  studentAuthMiddleware,
  deleteStudentProfile,
);

// Tutor profile routes
router.post(
  "/tutor/create",
  authMiddleware,
  tutorAuthMiddleware,
  createTutorProfile,
);

router.get("/tutor", authMiddleware, tutorAuthMiddleware, getTutorProfile);

router.put(
  "/tutor/update",
  authMiddleware,
  tutorAuthMiddleware,
  updateTutorProfile,
);

router.delete(
  "/tutor/delete",
  authMiddleware,
  tutorAuthMiddleware,
  deleteTutorProfile,
);

export default router;
