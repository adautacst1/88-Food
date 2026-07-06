const { ok, created, withErrorHandling } = require("@/lib/apiResponse");
const restaurantesController = require("@/server/controllers/restaurantesController");

exports.GET = withErrorHandling(async (req) => {
  const result = await restaurantesController.list(req);
  return ok(result);
});

exports.POST = withErrorHandling(async (req) => {
  const restaurante = await restaurantesController.create(req);
  return created(restaurante);
});
