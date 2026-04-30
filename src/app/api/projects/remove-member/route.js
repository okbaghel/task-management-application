import { connectDB } from "@/backend/config/db";
import { removeMemberController } from "@/backend/controllers/project.controller";

export async function POST(req) {
  await connectDB();
  return removeMemberController(req);
}