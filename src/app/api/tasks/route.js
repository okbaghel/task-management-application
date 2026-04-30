import { connectDB } from "@/backend/config/db";
import {
  createTaskController,
  getTasksController,
} from "@/backend/controllers/task.controller";

export async function POST(req) {
  await connectDB();
  return createTaskController(req);
}

export async function GET(req) {
  await connectDB();
  return getTasksController(req);
}