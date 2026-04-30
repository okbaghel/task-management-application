import { connectDB } from "@/backend/config/db";
import { addMemberController } from "@/backend/controllers/project.controller";

export async function POST(req) {
  await connectDB();
  return addMemberController(req);
}