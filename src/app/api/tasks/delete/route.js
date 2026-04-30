import { connectDB } from "@/backend/config/db";
import { deleteTaskController } from "@/backend/controllers/task.controller";

export async function DELETE(req) {
  await connectDB();
  return deleteTaskController(req);
}