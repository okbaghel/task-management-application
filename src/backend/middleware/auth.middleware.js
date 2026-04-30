import { verifyToken } from "../utils/jwt.js";

export const authMiddleware = (req) => {
  const cookie = req.headers.get("cookie") || "";
  const tokenEntry = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("token="));
  const token = tokenEntry?.split("=")[1];

  if (!token) throw new Error("Unauthorized");

  const decoded = verifyToken(token);

  return decoded;
};