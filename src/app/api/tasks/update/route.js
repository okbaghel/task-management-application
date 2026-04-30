import { connectDB } from "@/backend/config/db";
import { updateTaskController } from "@/backend/controllers/task.controller";

export async function PATCH(req) {
  await connectDB();
  return updateTaskController(req);
}