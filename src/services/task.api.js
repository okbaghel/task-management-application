
export const createTask = async (data) => {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getTasks = async (projectId) => {
  const res = await fetch(`/api/tasks?projectId=${projectId}`);
  return res.json();
};

export const updateTask = async (data) => {
  const res = await fetch("/api/tasks/update", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const deleteTask = async (taskId) => {
  const res = await fetch("/api/tasks/delete", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ taskId }),
  });
  return res.json();
};

export const getDashboardStats = async (projectId) => {
  const res = await fetch(`/api/dashboard?projectId=${projectId}`);
  return res.json();
};