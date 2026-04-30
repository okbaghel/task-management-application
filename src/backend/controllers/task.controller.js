import { authMiddleware } from "../middleware/auth.middleware.js";
import * as taskService from "../services/task.service.js";

export const createTaskController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const task = await taskService.createTaskService(body, user.id);

    return Response.json(task, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};


export const getTasksController = async (req) => {
  try {
    const user = authMiddleware(req);

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");

    const tasks = await taskService.getTasksService(
      projectId,
      user.id
    );

    return Response.json(tasks);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};



export const updateTaskController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const task = await taskService.updateTaskService(
      body.taskId,
      body,
      user.id
    );

    return Response.json(task);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};


export const deleteTaskController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const result = await taskService.deleteTaskService(
      body.taskId,
      user.id
    );

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};