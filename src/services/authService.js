import api from "./api";

const authService = {
  registerCliente: (data) => api.post("/auth/register/cliente", data, { auth: false }),
  registerRestaurante: (data) =>
    api.post("/auth/register/restaurante", data, { auth: false }),
  login: (data) => api.post("/auth/login", data, { auth: false }),
  me: () => api.get("/auth/me"),
};

export default authService;
