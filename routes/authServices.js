import express from "express";
import {
  changeRole,
  getMyProfile,
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/authController.js";
import {
  adminAuthMiddleware,
  authMiddleware,
} from "../middleware/AuthMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", authMiddleware, getMyProfile);
router.post("/logout", authMiddleware, logoutUser);

// Admin routes
router.patch(
  "/admin/users/:userId/role",
  authMiddleware,
  adminAuthMiddleware,
  changeRole,
);

export default router;
