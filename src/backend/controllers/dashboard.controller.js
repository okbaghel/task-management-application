import { authMiddleware } from "../middleware/auth.middleware.js";
import { getDashboardService } from "../services/dashboard.service.js";

export const getDashboardController = async (req) => {
  try {
    const user = authMiddleware(req);
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");

    if (!projectId) {
      return Response.json({ error: "projectId is required" }, { status: 400 });
    }

    const dashboard = await getDashboardService(projectId, user.id);
    return Response.json(dashboard);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};
