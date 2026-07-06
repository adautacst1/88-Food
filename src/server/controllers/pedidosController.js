const pedidoService = require("../services/pedidoService");
const { withAuth } = require("../middlewares/withAuth");
const { getPagination } = require("../middlewares/parseQuery");
const { validate, createPedidoSchema, updatePedidoStatusSchema } = require("@/lib/validations");

const pedidosController = {
  async list(req) {
    const authUser = withAuth(req);
    const { searchParams } = new URL(req.url);
    const { page, limit } = getPagination(searchParams);
    return pedidoService.list({
      status: searchParams.get("status") || undefined,
      page,
      limit,
      authUser,
    });
  },

  async create(req) {
    const authUser = withAuth(req, "CLIENTE");
    const body = await req.json();
    const data = validate(createPedidoSchema, body);
    return pedidoService.create(data, authUser);
  },

  async getById(req, id) {
    const authUser = withAuth(req);
    return pedidoService.getById(id, authUser);
  },

  async updateStatus(req, id) {
    const authUser = withAuth(req, "RESTAURANTE", "ADMIN");
    const body = await req.json();
    const data = validate(updatePedidoStatusSchema, body);
    return pedidoService.updateStatus(id, data.status, authUser);
  },
};

module.exports = pedidosController;
