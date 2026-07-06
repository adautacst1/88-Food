const { ok, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const pedidosController = require("@/server/controllers/pedidosController");

exports.PATCH = withErrorHandling(async (req, { params }) => {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  const pedido = await pedidosController.updateStatus(req, id);
  return ok(pedido);
});
