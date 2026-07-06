const { created, withErrorHandling } = require("@/lib/apiResponse");
const authController = require("@/server/controllers/authController");

exports.POST = withErrorHandling(async (req) => {
  const user = await authController.registerCliente(req);
  return created(user);
});
