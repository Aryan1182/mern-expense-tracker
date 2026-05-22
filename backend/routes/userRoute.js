import express from "express";

import {
  loginUser,
  registerUser,
  getCurrentUser // 1. ADD THIS IMPORT
} from "../controllers/userController.js";

import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// Protected Routes
// 2. FIX THIS ROUTE
userRouter.get("/me", authMiddleware, getCurrentUser); 

userRouter.put("/profile", authMiddleware, (req, res) => {
  res.send("Profile Updated");
});

userRouter.put("/password", authMiddleware, (req, res) => {
  res.send("Password Updated");
});

export default userRouter;