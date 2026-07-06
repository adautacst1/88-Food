const { ok, noContent, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const restaurantesController = require("@/server/controllers/restaurantesController");

function parseId(params) {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  return id;
}

exports.GET = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const restaurante = await restaurantesController.getById(req, id);
  return ok(restaurante);
});

exports.PUT = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const restaurante = await restaurantesController.update(req, id);
  return ok(restaurante);
});

exports.DELETE = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  await restaurantesController.remove(req, id);
  return noContent();
});
