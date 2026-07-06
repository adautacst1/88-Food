const { ok, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const clientesController = require("@/server/controllers/clientesController");

exports.PATCH = withErrorHandling(async (req, { params }) => {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  const cliente = await clientesController.bloquear(req, id);
  return ok(cliente);
});
