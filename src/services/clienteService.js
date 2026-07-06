import api from "./api";

const clienteService = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return api.get(`/clientes${query ? `?${query}` : ""}`);
  },
  getById: (id) => api.get(`/clientes/${id}`),
  remove: (id) => api.delete(`/clientes/${id}`),
  bloquear: (id, bloqueado) => api.patch(`/clientes/${id}/bloquear`, { bloqueado }),
};

export default clienteService;
