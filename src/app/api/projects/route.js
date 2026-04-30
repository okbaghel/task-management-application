import { connectDB } from "@/backend/config/db";
import {
  createProjectController,
  getProjectsController,
} from "@/backend/controllers/project.controller";

export async function POST(req) {
  await connectDB();
  return createProjectController(req);
}

export async function GET(req) {
  await connectDB();
  return getProjectsController(req);
}