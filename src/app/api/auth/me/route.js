const { ok, withErrorHandling } = require("@/lib/apiResponse");
const authController = require("@/server/controllers/authController");

exports.GET = withErrorHandling(async (req) => {
  const user = await authController.me(req);
  return ok(user);
});
