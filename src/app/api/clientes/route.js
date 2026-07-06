const { ok, withErrorHandling } = require("@/lib/apiResponse");
const clientesController = require("@/server/controllers/clientesController");

exports.GET = withErrorHandling(async (req) => {
  const result = await clientesController.list(req);
  return ok(result);
});
