import * as projectRepo from "../repositories/project.repo.js";
import User from "../models/User.js";

export const createProjectService = async (data, userId) => {
  const project = await projectRepo.createProjectRepo({
    name: data.name,
    admin: userId,
    members: [userId],
  });

  // Creator becomes an Admin user as per requirement.
  await User.findByIdAndUpdate(userId, { role: "Admin" });

  return project;
};

export const getUserProjectsService = async (userId) => {
  const user = await User.findById(userId);

  if (user?.role === "Admin") {
    return projectRepo.getAllProjectsRepo();
  }

  return projectRepo.getProjectsByUserRepo(userId);
};


export const addMemberService = async (projectId, memberId, userId, memberEmail) => {
  const project = await projectRepo.findProjectByIdRepo(projectId);
  const user = await User.findById(userId);

  if (!project) throw new Error("Project not found");

  // Project admin or global admin can manage members.
  if (project.admin.toString() !== userId && user?.role !== "Admin") {
    throw new Error("Only admin can add members");
  }

  let targetMemberId = memberId;

  if (!targetMemberId && memberEmail) {
    const member = await User.findOne({ email: memberEmail.toLowerCase().trim() });
    if (!member) throw new Error("Member with this email not found");
    targetMemberId = member._id.toString();
  }

  if (!targetMemberId) {
    throw new Error("memberId or memberEmail is required");
  }

  return await projectRepo.addMemberRepo(projectId, targetMemberId);
};


export const removeMemberService = async (projectId, memberId, userId) => {
  const project = await projectRepo.findProjectByIdRepo(projectId);
  const user = await User.findById(userId);
  if (!project) throw new Error("Project not found");

  if (project.admin.toString() !== userId && user?.role !== "Admin") {
    throw new Error("Only admin can remove members");
  }

  if (project.admin.toString() === memberId) {
    throw new Error("Admin cannot be removed from project");
  }

  return await projectRepo.removeMemberRepo(projectId, memberId);
};