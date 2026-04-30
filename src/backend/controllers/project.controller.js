import { authMiddleware } from "../middleware/auth.middleware.js";
import * as projectService from "../services/project.service.js";


export const createProjectController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const project = await projectService.createProjectService(
      body,
      user.id
    );

    return Response.json(project, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};




export const getProjectsController = async (req) => {
  try {
    const user = authMiddleware(req);

    const projects = await projectService.getUserProjectsService(user.id);

    return Response.json(projects);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};




export const addMemberController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const project = await projectService.addMemberService(
      body.projectId,
      body.memberId,
      user.id,
      body.memberEmail
    );

    return Response.json(project);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};


export const removeMemberController = async (req) => {
  try {
    const user = authMiddleware(req);
    const body = await req.json();

    const project = await projectService.removeMemberService(
      body.projectId,
      body.memberId,
      user.id
    );

    return Response.json(project);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
};