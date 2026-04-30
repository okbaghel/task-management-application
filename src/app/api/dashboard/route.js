

import { connectDB } from "@/backend/config/db";
import { getDashboardController } from "@/backend/controllers/dashboard.controller";

export async function GET(req) {
  await connectDB();
  return getDashboardController(req);
}