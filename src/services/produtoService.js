import api from "./api";

const produtoService = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return api.get(`/produtos${query ? `?${query}` : ""}`, { auth: false });
  },
  getById: (id) => api.get(`/produtos/${id}`, { auth: false }),
  create: (data) => api.post("/produtos", data),
  update: (id, data) => api.put(`/produtos/${id}`, data),
  remove: (id) => api.delete(`/produtos/${id}`),
};

export default produtoService;
