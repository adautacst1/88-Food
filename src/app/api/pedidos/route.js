const { ok, created, withErrorHandling } = require("@/lib/apiResponse");
const pedidosController = require("@/server/controllers/pedidosController");

exports.GET = withErrorHandling(async (req) => {
  const result = await pedidosController.list(req);
  return ok(result);
});

exports.POST = withErrorHandling(async (req) => {
  const pedido = await pedidosController.create(req);
  return created(pedido);
});
