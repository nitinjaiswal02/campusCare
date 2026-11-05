import api from "./api";

export const authService = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
};

export const issueService = {
  create: (formData) =>
    api.post("/issues", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  list: (params) => api.get("/issues", { params }),
  getById: (id) => api.get(`/issues/${id}`),
  update: (id, payload) => api.put(`/issues/${id}`, payload),
  start: (id) => api.put(`/issues/${id}/start`),
  addWorkNote: (id, note) => api.post(`/issues/${id}/work-notes`, { note }),
  resolve: (id, resolutionNotes) => api.put(`/issues/${id}/resolve`, { resolutionNotes }),
  reassign: (id, payload) => api.put(`/issues/${id}/reassign`, payload),
  submitFeedback: (id, payload) => api.post(`/issues/${id}/feedback`, payload),
};

export const notificationService = {
  list: () => api.get("/notifications"),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put("/notifications/read-all"),
};

export const reportService = {
  dashboard: () => api.get("/reports/dashboard"),
  byCategory: () => api.get("/reports/category"),
  byStatus: () => api.get("/reports/status"),
  byPriority: () => api.get("/reports/priority"),
  byDepartment: () => api.get("/reports/department"),
};

export const userService = {
  list: (params) => api.get("/users", { params }),
  create: (payload) => api.post("/users", payload),
  update: (id, payload) => api.put(`/users/${id}`, payload),
  remove: (id) => api.delete(`/users/${id}`),
};

export const departmentService = {
  list: () => api.get("/departments"),
  create: (payload) => api.post("/departments", payload),
  update: (id, payload) => api.put(`/departments/${id}`, payload),
  remove: (id) => api.delete(`/departments/${id}`),
};
