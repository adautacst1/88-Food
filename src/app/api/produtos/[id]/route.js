const { ok, noContent, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const produtosController = require("@/server/controllers/produtosController");

function parseId(params) {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  return id;
}

exports.GET = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const produto = await produtosController.getById(req, id);
  return ok(produto);
});

exports.PUT = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const produto = await produtosController.update(req, id);
  return ok(produto);
});

exports.DELETE = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  await produtosController.remove(req, id);
  return noContent();
});
