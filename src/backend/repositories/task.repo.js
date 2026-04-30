import Task from "../models/Task.js";

export const createTaskRepo = (data) => {
  return Task.create(data);
};

export const getTasksByProjectRepo = (projectId) => {
  return Task.find({ project: projectId })
    .populate("assignedTo", "name email role")
    .sort({ createdAt: -1 });
};

export const findTaskByIdRepo = (taskId) => {
  return Task.findById(taskId).populate("assignedTo", "name email role");
};

export const updateTaskRepo = (taskId, data) => {
  return Task.findByIdAndUpdate(taskId, data, { new: true }).populate(
    "assignedTo",
    "name email role"
  );
};

export const deleteTaskRepo = (taskId) => {
  return Task.findByIdAndDelete(taskId);
};
