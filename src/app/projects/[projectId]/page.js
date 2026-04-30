"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { addMember, getProjects, removeMember } from "@/services/project.api";
import { createTask, deleteTask, getDashboardStats, getTasks, updateTask } from "@/services/task.api";

const STATUS_OPTIONS = ["Todo", "InProgress", "Done"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];

export default function ProjectPage() {
  const params = useParams();
  const projectId = params?.projectId;

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [memberEmail, setMemberEmail] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    assignedTo: "",
  });

  const currentProject = useMemo(
    () => projects.find((project) => project._id === projectId),
    [projects, projectId]
  );
  const members = currentProject?.members || [];

  const loadPage = async () => {
    const [projectRes, taskRes, dashboardRes] = await Promise.all([
      getProjects(),
      getTasks(projectId),
      getDashboardStats(projectId),
    ]);
    setProjects(Array.isArray(projectRes) ? projectRes : []);
    setTasks(Array.isArray(taskRes) ? taskRes : []);
    setDashboard(dashboardRes?.error ? null : dashboardRes);
  };

  useEffect(() => {
    if (projectId) loadPage();
  }, [projectId]);

  useEffect(() => {
    if (members.length > 0 && !form.assignedTo) {
      setForm((prev) => ({ ...prev, assignedTo: members[0]._id }));
    }
  }, [members, form.assignedTo]);

  const onCreateTask = async (e) => {
    e.preventDefault();
    const result = await createTask({ ...form, project: projectId, dueDate: new Date(form.dueDate) });
    if (result.error) { alert(result.error); return; }
    setForm({ title: "", description: "", dueDate: "", priority: "Medium", assignedTo: members[0]?._id || "" });
    loadPage();
  };

  const onStatusChange = async (taskId, status) => {
    const result = await updateTask({ taskId, status });
    if (result.error) { alert(result.error); return; }
    loadPage();
  };

  const onDeleteTask = async (taskId) => {
    const result = await deleteTask(taskId);
    if (result.error) { alert(result.error); return; }
    loadPage();
  };

  const onAddMember = async (e) => {
    e.preventDefault();
    if (!memberEmail.trim()) return;
    const result = await addMember({ projectId, memberEmail: memberEmail.trim() });
    if (result.error) { alert(result.error); return; }
    setMemberEmail("");
    loadPage();
  };

  const onRemoveMember = async (memberId) => {
    const result = await removeMember({ projectId, memberId });
    if (result.error) { alert(result.error); return; }
    loadPage();
  };

  const totalTasks = dashboard?.totalTasks || 0;
  const overdueTasks = dashboard?.overdueTasks || 0;
  const todoCount = dashboard?.statusStats?.find((s) => s._id === "Todo")?.count || 0;
  const doneCount = dashboard?.statusStats?.find((s) => s._id === "Done")?.count || 0;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .proj-root {
          font-family: 'IBM Plex Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
          min-height: 100vh;
          background: #f7f7fb;
          padding: 48px 16px 64px;
        }

        .proj-inner {
          width: 100%;
          max-width: 860px;
          margin: 0 auto;
        }

        /* ── Page header ── */
        .proj-header {
          margin-bottom: 28px;
        }

        .proj-eyebrow {
          font-size: 12px;
          font-weight: 600;
          color: #7132f5;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .proj-title {
          font-size: 28px;
          font-weight: 700;
          color: #101114;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        /* ── Stat cards ── */
        .proj-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }

        .proj-stat-card {
          background: #ffffff;
          border: 1px solid #dedee5;
          border-radius: 14px;
          padding: 16px 18px;
          box-shadow: rgba(0,0,0,0.03) 0px 4px 24px;
        }

        .proj-stat-label {
          font-size: 11px;
          font-weight: 600;
          color: #9497a9;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .proj-stat-value {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
          line-height: 1;
        }

        .proj-stat-value--purple { color: #7132f5; }
        .proj-stat-value--red    { color: #dc2626; }
        .proj-stat-value--gray   { color: #686b82; }
        .proj-stat-value--green  { color: #149e61; }

        /* ── Section card ── */
        .proj-card {
          background: #ffffff;
          border: 1px solid #dedee5;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 16px;
          box-shadow: rgba(0,0,0,0.03) 0px 4px 24px;
        }

        .proj-card-title {
          font-size: 15px;
          font-weight: 600;
          color: #101114;
          letter-spacing: -0.2px;
          margin-bottom: 14px;
        }

        /* ── Shared input / select ── */
        .proj-input,
        .proj-select {
          width: 100%;
          height: 42px;
          padding: 0 12px;
          font-family: inherit;
          font-size: 14px;
          color: #101114;
          background: #f7f7fb;
          border: 1.5px solid #dedee5;
          border-radius: 10px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
          -webkit-appearance: none;
          appearance: none;
        }

        .proj-input::placeholder { color: #9497a9; }

        .proj-input:hover:not(:focus),
        .proj-select:hover:not(:focus) {
          border-color: #686b82;
          background: #ffffff;
        }

        .proj-input:focus,
        .proj-select:focus {
          border-color: #7132f5;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(113, 50, 245, 0.10);
        }

        /* ── Buttons ── */
        .proj-btn-primary {
          height: 42px;
          padding: 0 18px;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          background: #7132f5;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
        }

        .proj-btn-primary:hover {
          background: #5741d8;
          box-shadow: 0 4px 14px rgba(113, 50, 245, 0.28);
        }

        .proj-btn-primary:active { transform: scale(0.98); }

        .proj-btn-danger {
          height: 34px;
          padding: 0 12px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          color: #dc2626;
          background: rgba(239,68,68,0.07);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          transition: background 0.15s ease, border-color 0.15s ease;
          flex-shrink: 0;
        }

        .proj-btn-danger:hover {
          background: rgba(239,68,68,0.13);
          border-color: rgba(239,68,68,0.40);
        }

        .proj-btn-ghost {
          height: 34px;
          padding: 0 12px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          color: #5741d8;
          background: rgba(113,50,245,0.07);
          border: 1px solid rgba(113,50,245,0.18);
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          transition: background 0.15s ease;
          -webkit-appearance: none;
          appearance: none;
        }

        .proj-btn-ghost:hover {
          background: rgba(113,50,245,0.13);
        }

        /* ── Member form ── */
        .proj-member-form {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-bottom: 12px;
        }

        /* ── Member row ── */
        .proj-member-list { display: flex; flex-direction: column; gap: 8px; }

        .proj-member-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: #f7f7fb;
          border: 1px solid #dedee5;
          border-radius: 10px;
          padding: 10px 14px;
        }

        .proj-member-info { display: flex; align-items: center; gap: 10px; }

        .proj-member-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(113,50,245,0.10);
          color: #7132f5;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .proj-member-name {
          font-size: 14px;
          font-weight: 600;
          color: #101114;
        }

        .proj-member-email {
          font-size: 12px;
          color: #9497a9;
        }

        /* ── Task form grid ── */
        .proj-task-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .proj-task-form-full {
          grid-column: 1 / -1;
        }

        /* ── Task list ── */
        .proj-task-list { display: flex; flex-direction: column; gap: 8px; }

        .proj-task-row {
          background: #ffffff;
          border: 1px solid #dedee5;
          border-radius: 14px;
          padding: 14px 18px;
          box-shadow: rgba(16,24,40,0.04) 0px 1px 4px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .proj-task-row:hover {
          border-color: rgba(113,50,245,0.25);
          box-shadow: 0 4px 16px rgba(113,50,245,0.08);
        }

        .proj-task-left { flex: 1; min-width: 0; }

        .proj-task-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 5px;
          flex-wrap: wrap;
        }

        .proj-task-name {
          font-size: 14px;
          font-weight: 600;
          color: #101114;
          letter-spacing: -0.1px;
        }

        .proj-task-meta {
          font-size: 12px;
          color: #9497a9;
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .proj-task-meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .proj-task-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        /* ── Badges ── */
        .proj-badge {
          display: inline-flex;
          align-items: center;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 6px;
          white-space: nowrap;
        }

        .proj-badge--high    { background: rgba(239,68,68,0.12);  color: #b91c1c; }
        .proj-badge--medium  { background: rgba(251,191,36,0.16); color: #92400e; }
        .proj-badge--low     { background: rgba(20,158,97,0.16);  color: #026b3f; }
        .proj-badge--todo    { background: rgba(104,107,130,0.12); color: #484b5e; }
        .proj-badge--inprog  { background: rgba(113,50,245,0.10); color: #5741d8; }
        .proj-badge--done    { background: rgba(20,158,97,0.16);  color: #026b3f; }

        /* ── Section divider label ── */
        .proj-section-label {
          font-size: 12px;
          font-weight: 600;
          color: #9497a9;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 10px;
          padding: 0 2px;
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .proj-root { padding: 32px 12px 48px; }
          .proj-title { font-size: 22px; }
          .proj-stats { grid-template-columns: repeat(2, 1fr); }
          .proj-task-form { grid-template-columns: 1fr; }
          .proj-task-row { flex-direction: column; align-items: flex-start; }
          .proj-task-right { width: 100%; }
          .proj-member-form { flex-direction: column; }
          .proj-btn-primary { width: 100%; justify-content: center; }
        }
      `}</style>

      <main className="proj-root">
        <div className="proj-inner">

          {/* Page header */}
          <div className="proj-header">
            <div className="proj-eyebrow">Project</div>
            <h1 className="proj-title">{currentProject?.name || "Project"}</h1>
          </div>

          {/* Stat cards */}
          <div className="proj-stats">
            <div className="proj-stat-card">
              <div className="proj-stat-label">Total Tasks</div>
              <div className="proj-stat-value proj-stat-value--purple">{totalTasks}</div>
            </div>
            <div className="proj-stat-card">
              <div className="proj-stat-label">Overdue</div>
              <div className="proj-stat-value proj-stat-value--red">{overdueTasks}</div>
            </div>
            <div className="proj-stat-card">
              <div className="proj-stat-label">Todo</div>
              <div className="proj-stat-value proj-stat-value--gray">{todoCount}</div>
            </div>
            <div className="proj-stat-card">
              <div className="proj-stat-label">Done</div>
              <div className="proj-stat-value proj-stat-value--green">{doneCount}</div>
            </div>
          </div>

          {/* Team Members */}
          <div className="proj-card">
            <div className="proj-card-title">Team Members</div>

            <form onSubmit={onAddMember} className="proj-member-form">
              <input
                className="proj-input"
                type="email"
                placeholder="Enter member email to add…"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
              />
              <button type="submit" className="proj-btn-primary">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add member
              </button>
            </form>

            {members.length > 0 && (
              <div className="proj-member-list">
                {members.map((member) => (
                  <div key={member._id} className="proj-member-row">
                    <div className="proj-member-info">
                      <div className="proj-member-avatar">
                        {member.name?.[0]?.toUpperCase() || "?"}
                      </div>
                      <div>
                        <div className="proj-member-name">{member.name}</div>
                        <div className="proj-member-email">{member.email}</div>
                      </div>
                    </div>
                    <button className="proj-btn-danger" onClick={() => onRemoveMember(member._id)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Create Task */}
          <div className="proj-card">
            <div className="proj-card-title">New Task</div>
            <form onSubmit={onCreateTask} className="proj-task-form">
              <input
                className="proj-input"
                placeholder="Title"
                required
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              />
              <input
                className="proj-input"
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              />
              <input
                className="proj-input"
                type="date"
                required
                value={form.dueDate}
                onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
              />
              <select
                className="proj-select"
                value={form.priority}
                onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <select
                className="proj-select proj-task-form-full"
                value={form.assignedTo}
                onChange={(e) => setForm((prev) => ({ ...prev, assignedTo: e.target.value }))}
              >
                {members.map((m) => (
                  <option key={m._id} value={m._id}>{m.name}</option>
                ))}
              </select>
              <button type="submit" className="proj-btn-primary proj-task-form-full" style={{ width: "100%", justifyContent: "center" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Create Task
              </button>
            </form>
          </div>

          {/* Task List */}
          {tasks.length > 0 && (
            <>
              <div className="proj-section-label">{tasks.length} {tasks.length === 1 ? "task" : "tasks"}</div>
              <div className="proj-task-list">
                {tasks.map((task) => {
                  const priorityClass = {
                    High: "proj-badge--high",
                    Medium: "proj-badge--medium",
                    Low: "proj-badge--low",
                  }[task.priority] || "proj-badge--medium";

                  const statusClass = {
                    Todo: "proj-badge--todo",
                    InProgress: "proj-badge--inprog",
                    Done: "proj-badge--done",
                  }[task.status] || "proj-badge--todo";

                  return (
                    <div key={task._id} className="proj-task-row">
                      <div className="proj-task-left">
                        <div className="proj-task-title-row">
                          <span className="proj-task-name">{task.title}</span>
                          <span className={`proj-badge ${priorityClass}`}>{task.priority}</span>
                          <span className={`proj-badge ${statusClass}`}>{task.status}</span>
                        </div>
                        <div className="proj-task-meta">
                          <span className="proj-task-meta-item">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                            </svg>
                            {task.assignedTo?.name || "Unassigned"}
                          </span>
                          <span className="proj-task-meta-item">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                            </svg>
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="proj-task-right">
                        <select
                          className="proj-btn-ghost"
                          value={task.status}
                          onChange={(e) => onStatusChange(task._id, e.target.value)}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button className="proj-btn-danger" onClick={() => onDeleteTask(task._id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tasks.length === 0 && (
            <div style={{
              background: "#ffffff",
              border: "1.5px dashed #dedee5",
              borderRadius: 16,
              padding: "48px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              textAlign: "center",
            }}>
              <div style={{
                width: 48, height: 48,
                background: "rgba(113,50,245,0.08)",
                borderRadius: 14,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#7132f5",
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#101114" }}>No tasks yet</div>
              <div style={{ fontSize: 13, color: "#9497a9", lineHeight: 1.5, maxWidth: 280 }}>
                Create your first task above to start tracking work for this project.
              </div>
            </div>
          )}

        </div>
      </main>
    </>
  );
}