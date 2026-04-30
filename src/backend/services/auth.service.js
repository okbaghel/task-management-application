import User from "../models/User.js";
import { signToken } from "../utils/jwt.js";

export const signupService = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const user = await User.create({ name, email, password });
  const safeUser = user.toObject();
  delete safeUser.password;

  const token = signToken({ id: user._id });

  return { user: safeUser, token };
};


export const loginService = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) throw new Error("Invalid credentials");

  const isMatch = await user.comparePassword(password);

  if (!isMatch) throw new Error("Invalid credentials");

  const token = signToken({ id: user._id });
  const safeUser = user.toObject();
  delete safeUser.password;

  return { user: safeUser, token };
};