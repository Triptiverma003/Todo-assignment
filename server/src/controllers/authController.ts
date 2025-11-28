import { Request, Response } from "express";
import User from "../models/User";
import Log from "../models/Log";
import { generateToken } from "../utils/generateToken";
import { createResetToken, hashToken } from "../utils/hashToken";

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id.toString());

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    await Log.create({ message: (err as Error).message, stack: (err as Error).stack, route: "/signup" });
    res.status(500).json({ message: "Signup failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await user.comparePassword(password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user._id.toString());

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    await Log.create({ message: (err as Error).message, stack: (err as Error).stack, route: "/login" });
    res.status(500).json({ message: "Login failed" });
  }
};

// src/controllers/authController.ts

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    
    // Security Best Practice: Don't tell the user if the email doesn't exist
    if (!user) return res.json({ message: "If email exists, reset link will be sent" });

    const resetToken = createResetToken();
    const hashed = hashToken(resetToken);

    user.resetPasswordToken = hashed;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    await user.save();
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
    console.log("---------------------------------------------------------");
    console.log("📨 MOCK EMAIL SERVICE");
    console.log(`To: ${email}`);
    console.log(`Subject: Password Reset Request`);
    console.log(`Link: ${resetUrl}`);
    console.log("---------------------------------------------------------");

    // 👇 3. Send success response (Don't send the token back in the response anymore)
    res.json({ message: "If email exists, reset link will be sent" });

  } catch (err) {
    await Log.create({ message: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json({ message: "Failed to process request" });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const hashed = hashToken(token);

    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: new Date() }
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.password = password;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    await Log.create({ message: (err as Error).message, route: "/reset-password" });
    res.status(500).json({ message: "Failed to reset password" });
  }
};
