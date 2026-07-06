const categoriaService = require("../services/categoriaService");
const { withAuth } = require("../middlewares/withAuth");
const { getBoolean } = require("../middlewares/parseQuery");
const { validate, createCategoriaSchema, updateCategoriaSchema } = require("@/lib/validations");

const categoriasController = {
  async list(req) {
    const { searchParams } = new URL(req.url);
    return categoriaService.list(getBoolean(searchParams, "ativo"));
  },

  async create(req) {
    withAuth(req, "ADMIN");
    const body = await req.json();
    const data = validate(createCategoriaSchema, body);
    return categoriaService.create(data);
  },

  async update(req, id) {
    withAuth(req, "ADMIN");
    const body = await req.json();
    const data = validate(updateCategoriaSchema, body);
    return categoriaService.update(id, data);
  },

  async remove(req, id) {
    withAuth(req, "ADMIN");
    await categoriaService.delete(id);
  },
};

module.exports = categoriasController;
