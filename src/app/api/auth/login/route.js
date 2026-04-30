import { connectDB } from "@/backend/config/db";
import { loginController } from "@/backend/controllers/auth.controller";

export async function POST(req) {
  await connectDB();
  return loginController(req);
}