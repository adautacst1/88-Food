const produtoService = require("../services/produtoService");
const { withAuth } = require("../middlewares/withAuth");
const { getPagination, getBoolean, getInt } = require("../middlewares/parseQuery");
const { validate, createProdutoSchema, updateProdutoSchema } = require("@/lib/validations");

const produtosController = {
  async list(req) {
    const { searchParams } = new URL(req.url);
    const { page, limit } = getPagination(searchParams);

    return produtoService.list({
      restauranteId: getInt(searchParams, "restauranteId"),
      categoriaId: getInt(searchParams, "categoriaId"),
      nome: searchParams.get("nome") || undefined,
      disponivel: getBoolean(searchParams, "disponivel"),
      page,
      limit,
    });
  },

  async listByRestaurante(req, restauranteId) {
    const { searchParams } = new URL(req.url);
    return produtoService.listByRestaurante(restauranteId, getBoolean(searchParams, "disponivel"));
  },

  async create(req) {
    const authUser = withAuth(req, "RESTAURANTE");
    const body = await req.json();
    const data = validate(createProdutoSchema, body);
    return produtoService.create(data, authUser);
  },

  async getById(req, id) {
    return produtoService.getById(id);
  },

  async update(req, id) {
    const authUser = withAuth(req, "RESTAURANTE");
    const body = await req.json();
    const data = validate(updateProdutoSchema, body);
    return produtoService.update(id, data, authUser);
  },

  async remove(req, id) {
    const authUser = withAuth(req, "RESTAURANTE");
    await produtoService.delete(id, authUser);
  },
};

module.exports = produtosController;
