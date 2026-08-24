import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

export const authMiddleware = async (req, res, next) => {
  try {
    // getting token from header
    let token = req.headers.authorization;
    // if token is missing
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token is missing",
        data: null,
      });
    }
    token = token.split(" ")[1];

    // verifying token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // removing password and token from user object and send to client
    const user = await User.findById(decoded.userId).select(
      "-password -token -resetPin -resetPinValidity",
    );

    // if user is not found
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found, Please login / register user",
        data: null,
      });
    }

    req.user = user;

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Unable authorize the user: ${error.message}`,
      data: null,
    });
  }
};

export const adminAuthMiddleware = async (req, res, next) => {
  try {
    const user = req.user;

    if (user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
        data: null,
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable check the user is admin auth",
      data: null,
    });
  }
};

export const tutorAuthMiddleware = async (req, res, next) => {
  try {
    const user = req.user;

    if (user.role !== "tutor" && user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
        data: null,
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable check the user is tutor auth",
      data: null,
    });
  }
};

export const studentAuthMiddleware = async (req, res, next) => {
  try {
    const user = req.user;

    if (user.role !== "student" && user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
        data: null,
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable check the user is student auth",
      data: null,
    });
  }
};
