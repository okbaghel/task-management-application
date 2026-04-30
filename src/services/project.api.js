

export const createProject = async (data) => {
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getProjects = async () => {
  const res = await fetch("/api/projects");
  return res.json();
};

export const addMember = async (data) => {
  const res = await fetch("/api/projects/add-member", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const removeMember = async (data) => {
  const res = await fetch("/api/projects/remove-member", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};