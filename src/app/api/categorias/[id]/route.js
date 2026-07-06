const { ok, noContent, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const categoriasController = require("@/server/controllers/categoriasController");

function parseId(params) {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  return id;
}

exports.PUT = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const categoria = await categoriasController.update(req, id);
  return ok(categoria);
});

exports.DELETE = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  await categoriasController.remove(req, id);
  return noContent();
});
