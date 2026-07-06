const { created, withErrorHandling } = require("@/lib/apiResponse");
const authController = require("@/server/controllers/authController");

exports.POST = withErrorHandling(async (req) => {
  const user = await authController.registerRestaurante(req);
  return created(user);
});
