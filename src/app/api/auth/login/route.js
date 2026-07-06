const { ok, withErrorHandling } = require("@/lib/apiResponse");
const authController = require("@/server/controllers/authController");

exports.POST = withErrorHandling(async (req) => {
  const result = await authController.login(req);
  return ok(result);
});
