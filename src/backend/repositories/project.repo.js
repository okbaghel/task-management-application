import Project from "../models/Project.js";

export const createProjectRepo = (data) => {
  return Project.create(data);
};

export const getProjectsByUserRepo = (userId) => {
  return Project.find({
    $or: [{ admin: userId }, { members: userId }],
  })
    .populate("admin", "name email role")
    .populate("members", "name email role");
};

export const getAllProjectsRepo = () => {
  return Project.find({})
    .populate("admin", "name email role")
    .populate("members", "name email role");
};

export const findProjectByIdRepo = (projectId) => {
  return Project.findById(projectId);
};

export const addMemberRepo = (projectId, userId) => {
  return Project.findByIdAndUpdate(
    projectId,
    { $addToSet: { members: userId } },
    { new: true }
  );
};

export const removeMemberRepo = (projectId, userId) => {
  return Project.findByIdAndUpdate(
    projectId,
    { $pull: { members: userId } },
    { new: true }
  );
};