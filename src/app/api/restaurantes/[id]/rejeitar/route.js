const { ok, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const restaurantesController = require("@/server/controllers/restaurantesController");

exports.PATCH = withErrorHandling(async (req, { params }) => {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  const restaurante = await restaurantesController.rejeitar(req, id);
  return ok(restaurante);
});
