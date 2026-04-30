import * as dashboardRepo from "../repositories/dashboard.repo.js";
import * as projectRepo from "../repositories/project.repo.js";
import User from "../models/User.js";

export const getDashboardService = async (projectId, userId) => {
  const project = await projectRepo.findProjectByIdRepo(projectId);
  const user = await User.findById(userId);

  if (!project) throw new Error("Project not found");

  const isMember =
    user?.role === "Admin" ||
    project.admin.toString() === userId ||
    project.members.some((memberId) => memberId.toString() === userId);

  if (!isMember) throw new Error("Not authorized");

  return dashboardRepo.getDashboardStatsRepo(projectId);
};
