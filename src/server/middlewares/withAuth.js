// Middleware/helper reutilizavel para exigir autenticacao (e opcionalmente
// um conjunto de papeis) antes de executar a logica de um controller.
const { getAuthUser, requireRole } = require("@/lib/auth");

function withAuth(req, ...papeis) {
  const authUser = getAuthUser(req);
  if (papeis.length > 0) {
    requireRole(authUser, ...papeis);
  }
  return authUser;
}

module.exports = { withAuth };
