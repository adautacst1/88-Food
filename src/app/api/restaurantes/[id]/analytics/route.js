exports.dynamic = "force-dynamic";

const { ok, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const restaurantesController = require("@/server/controllers/restaurantesController");

exports.GET = withErrorHandling(async (req, { params }) => {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  const analytics = await restaurantesController.analytics(req, id);
  return ok(analytics);
});
