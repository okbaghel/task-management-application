import { connectDB } from "@/backend/config/db";
import { signupController } from "@/backend/controllers/auth.controller";

export async function POST(req) {
  await connectDB();
  return signupController(req);
}