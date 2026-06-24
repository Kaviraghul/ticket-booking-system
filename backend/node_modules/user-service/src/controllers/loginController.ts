import bcrypt from "bcrypt";
import { Request, Response } from "express";

import RefreshToken from "../models/RefreshToken";
import User from "../models/User";

import { generateAccessToken, generateRefreshToken } from "../utils/jwt";

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        message: "Email and password are required",
      });

      return;
    }

    const user = await User.findOne({
      email,
    });

    if (!user) {
      res.status(401).json({
        message: "Invalid credentials",
      });

      return;
    }

    const isMatch = await bcrypt.compare(password, user.password as string);

    if (!isMatch) {
      res.status(401).json({
        message: "Invalid credentials",
      });

      return;
    }

    const accessToken = generateAccessToken(user._id.toString());

    const refreshToken = generateRefreshToken(user._id.toString());

    await RefreshToken.create({
      userId: user._id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    res.status(200).json({
      message: "Login successful",

      accessToken,
      refreshToken,

      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
