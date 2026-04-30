import * as taskRepo from "../repositories/task.repo.js";
import * as projectRepo from "../repositories/project.repo.js";
import User from "../models/User.js";

export const createTaskService = async (data, userId) => {
  const project = await projectRepo.findProjectByIdRepo(data.project);
  const user = await User.findById(userId);

  if (!project) throw new Error("Project not found");

  if (project.admin.toString() !== userId && user?.role !== "Admin") {
    throw new Error("Only admin can create tasks");
  }

  return await taskRepo.createTaskRepo(data);
};



export const getTasksService = async (projectId, userId) => {
  const project = await projectRepo.findProjectByIdRepo(projectId);
  const user = await User.findById(userId);

  if (!project) throw new Error("Project not found");

  const isMember =
    user?.role === "Admin" ||
    project.admin.toString() === userId ||
    project.members.some((memberId) => memberId.toString() === userId);

  if (!isMember) throw new Error("Not authorized");

  return await taskRepo.getTasksByProjectRepo(projectId);
};


export const updateTaskService = async (taskId, data, userId) => {
  const task = await taskRepo.findTaskByIdRepo(taskId);
  const user = await User.findById(userId);

  if (!task) throw new Error("Task not found");

  const project = await projectRepo.findProjectByIdRepo(task.project);
  if (!project) throw new Error("Project not found");

  const isAdmin = project.admin.toString() === userId || user?.role === "Admin";
  const isAssigned = task.assignedTo.toString() === userId;

  if (!isAdmin && !isAssigned) {
    throw new Error("Not allowed");
  }

  // Members can only move their own task status.
  const payload = isAdmin
    ? data
    : {
        status: data.status,
      };

  return await taskRepo.updateTaskRepo(taskId, payload);
};



export const deleteTaskService = async (taskId, userId) => {
  const task = await taskRepo.findTaskByIdRepo(taskId);
  const user = await User.findById(userId);
  if (!task) throw new Error("Task not found");

  const project = await projectRepo.findProjectByIdRepo(task.project);
  if (!project) throw new Error("Project not found");

  if (project.admin.toString() !== userId && user?.role !== "Admin") {
    throw new Error("Only admin can delete task");
  }

  return await taskRepo.deleteTaskRepo(taskId);
};

