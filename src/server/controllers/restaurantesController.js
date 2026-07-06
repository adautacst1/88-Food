const restauranteService = require("../services/restauranteService");
const { withAuth } = require("../middlewares/withAuth");
const { getAuthUserOptional } = require("@/lib/auth");
const { getPagination } = require("../middlewares/parseQuery");
const {
  validate,
  registerRestauranteSchema,
  updateRestauranteSchema,
  rejeitarRestauranteSchema,
} = require("@/lib/validations");
const { ApiError } = require("@/lib/apiResponse");

const restaurantesController = {
  async list(req) {
    const { searchParams } = new URL(req.url);
    const authUser = getAuthUserOptional(req);
    const { page, limit } = getPagination(searchParams);

    return restauranteService.list({
      nome: searchParams.get("nome") || undefined,
      status: searchParams.get("status") || undefined,
      page,
      limit,
      authUser,
    });
  },

  async create(req) {
    const authUser = withAuth(req, "ADMIN");
    const body = await req.json();
    const data = validate(registerRestauranteSchema, body);
    return restauranteService.createByAdmin(data);
  },

  async getById(req, id) {
    const authUser = getAuthUserOptional(req);
    return restauranteService.getById(id, authUser);
  },

  async update(req, id) {
    const authUser = withAuth(req);
    const body = await req.json();
    const data = validate(updateRestauranteSchema, body);
    return restauranteService.update(id, data, authUser);
  },

  async remove(req, id) {
    withAuth(req, "ADMIN");
    await restauranteService.delete(id);
  },

  async aprovar(req, id) {
    withAuth(req, "ADMIN");
    return restauranteService.aprovar(id);
  },

  async rejeitar(req, id) {
    withAuth(req, "ADMIN");
    let body = {};
    try {
      body = await req.json();
    } catch (e) {
      body = {};
    }
    const data = validate(rejeitarRestauranteSchema, body);
    return restauranteService.rejeitar(id, data.motivoRejeicao);
  },

  // ADMIN pode ver as analises de qualquer restaurante; RESTAURANTE so as
  // proprias (checado no service). CLIENTE nao tem acesso (nao esta na
  // lista de papeis permitidos abaixo).
  async analytics(req, id) {
    const authUser = withAuth(req, "ADMIN", "RESTAURANTE");
    return restauranteService.getAnalytics(id, authUser);
  },
};

module.exports = restaurantesController;
