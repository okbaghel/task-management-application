
import * as dashboardRepo from "../repositories/dashboard.repo.js";
import * as projectRepo from "../repositories/project.repo.js";

export const getDashboardService = async (projectId, userId) => {
  const project = await projectRepo.findProjectByIdRepo(projectId);

  if (!project) throw new Error("Project not found");

  // 🔐 Access check
  const isMember =
    project.admin.toString() === userId ||
    project.members.includes(userId);

  if (!isMember) throw new Error("Not authorized");

  return await dashboardRepo.getDashboardStatsRepo(projectId);
};