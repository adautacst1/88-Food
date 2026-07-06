const { ok, created, withErrorHandling } = require("@/lib/apiResponse");
const categoriasController = require("@/server/controllers/categoriasController");

exports.GET = withErrorHandling(async (req) => {
  const categorias = await categoriasController.list(req);
  return ok(categorias);
});

exports.POST = withErrorHandling(async (req) => {
  const categoria = await categoriasController.create(req);
  return created(categoria);
});
