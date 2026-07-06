const { ok, noContent, withErrorHandling, ApiError } = require("@/lib/apiResponse");
const clientesController = require("@/server/controllers/clientesController");

function parseId(params) {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id)) throw new ApiError("Identificador invalido.", 400);
  return id;
}

exports.GET = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  const cliente = await clientesController.getById(req, id);
  return ok(cliente);
});

exports.DELETE = withErrorHandling(async (req, { params }) => {
  const id = parseId(params);
  await clientesController.remove(req, id);
  return noContent();
});
