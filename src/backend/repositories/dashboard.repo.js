
import Task from "../models/Task.js";
import mongoose from 'mongoose';

export const getDashboardStatsRepo = async (projectId) => {
  const stats = await Task.aggregate([
    {
     $match: {
  project: new mongoose.Types.ObjectId(projectId),
}
    },

    {
      $facet: {
        totalTasks: [{ $count: "count" }],

        statusStats: [
          {
            $group: {
              _id: "$status",
              count: { $sum: 1 },
            },
          },
        ],

        overdueTasks: [
          {
            $match: {
              dueDate: { $lt: new Date() },
              status: { $ne: "Done" },
            },
          },
          { $count: "count" },
        ],

        tasksPerUser: [
          {
            $group: {
              _id: "$assignedTo",
              count: { $sum: 1 },
            },
          },
          {
            $lookup: {
              from: "users",
              localField: "_id",
              foreignField: "_id",
              as: "user",
            },
          },
          {
            $unwind: {
              path: "$user",
              preserveNullAndEmptyArrays: true,
            },
          },
          {
            $project: {
              _id: 1,
              count: 1,
              name: "$user.name",
              email: "$user.email",
            },
          },
        ],
      },
    },
  ]);

  const result = stats[0] || {};
  const totalTasks = result.totalTasks?.[0]?.count || 0;
  const overdueTasks = result.overdueTasks?.[0]?.count || 0;

  return {
    totalTasks,
    overdueTasks,
    statusStats: result.statusStats || [],
    tasksPerUser: result.tasksPerUser || [],
  };
};