import api from "./api";

const restauranteService = {
  // Por padrao, envia autenticacao (quando houver token) para que o admin
  // consiga listar restaurantes de qualquer status (PENDENTE/REJEITADO/
  // BLOQUEADO), nao apenas os APROVADOS. Chamadas publicas explicitas podem
  // passar { auth: false }.
  list: (params = {}) => {
    const { auth = true, ...queryParams } = params;
    const query = new URLSearchParams(
      Object.entries(queryParams).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return api.get(`/restaurantes${query ? `?${query}` : ""}`, { auth });
  },
  getById: (id) => api.get(`/restaurantes/${id}`, { auth: false }),
  update: (id, data) => api.put(`/restaurantes/${id}`, data),
  remove: (id) => api.delete(`/restaurantes/${id}`),
  aprovar: (id) => api.patch(`/restaurantes/${id}/aprovar`),
  rejeitar: (id, motivoRejeicao) => api.patch(`/restaurantes/${id}/rejeitar`, { motivoRejeicao }),
  listProdutos: (id, disponivel) =>
    api.get(`/restaurantes/${id}/produtos${disponivel !== undefined ? `?disponivel=${disponivel}` : ""}`, {
      auth: false,
    }),
  // ADMIN pode consultar as analises de qualquer restaurante; o proprio
  // RESTAURANTE pode consultar as suas (a regra de acesso e checada no
  // backend). Sempre autenticado.
  getAnalytics: (id) => api.get(`/restaurantes/${id}/analytics`),
};

export default restauranteService;
