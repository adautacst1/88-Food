import api from "./api";

const pedidoService = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return api.get(`/pedidos${query ? `?${query}` : ""}`);
  },
  create: (data) => api.post("/pedidos", data),
  getById: (id) => api.get(`/pedidos/${id}`),
  updateStatus: (id, status) => api.patch(`/pedidos/${id}/status`, { status }),
};

export default pedidoService;
