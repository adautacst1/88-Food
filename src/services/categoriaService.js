import api from "./api";

const categoriaService = {
  list: (ativo) => api.get(`/categorias${ativo !== undefined ? `?ativo=${ativo}` : ""}`, { auth: false }),
  create: (data) => api.post("/categorias", data),
  update: (id, data) => api.put(`/categorias/${id}`, data),
  remove: (id) => api.delete(`/categorias/${id}`),
};

export default categoriaService;
