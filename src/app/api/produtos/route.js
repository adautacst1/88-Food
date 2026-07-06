const { ok, created, withErrorHandling } = require("@/lib/apiResponse");
const produtosController = require("@/server/controllers/produtosController");

exports.GET = withErrorHandling(async (req) => {
  const result = await produtosController.list(req);
  return ok(result);
});

exports.POST = withErrorHandling(async (req) => {
  const produto = await produtosController.create(req);
  return created(produto);
});
