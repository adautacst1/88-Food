const { ok, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const produtosController = require("@/server/controllers/produtosController");

exports.GET = withErrorHandling(async (req, { params }) => {
  const restauranteId = parseInt(params.id, 10);
  if (Number.isNaN(restauranteId)) throw new ApiError("Identificador invalido.", 400);
  const produtos = await produtosController.listByRestaurante(req, restauranteId);
  return ok(produtos);
});
