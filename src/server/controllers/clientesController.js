const clienteService = require("../services/clienteService");
const { withAuth } = require("../middlewares/withAuth");
const { getPagination } = require("../middlewares/parseQuery");
const { validate, bloquearClienteSchema } = require("@/lib/validations");

const clientesController = {
  async list(req) {
    withAuth(req, "ADMIN");
    const { searchParams } = new URL(req.url);
    const { page, limit } = getPagination(searchParams);
    return clienteService.list({
      nome: searchParams.get("nome") || undefined,
      email: searchParams.get("email") || undefined,
      page,
      limit,
    });
  },

  async getById(req, id) {
    withAuth(req, "ADMIN");
    return clienteService.getById(id);
  },

  async remove(req, id) {
    withAuth(req, "ADMIN");
    await clienteService.delete(id);
  },

  async bloquear(req, id) {
    withAuth(req, "ADMIN");
    const body = await req.json();
    const data = validate(bloquearClienteSchema, body);
    return clienteService.bloquear(id, data.bloqueado);
  },
};

module.exports = clientesController;
