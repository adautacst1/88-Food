const { verifyToken } = require("./jwt");
const { ApiError } = require("./apiResponse");

// Extrai e valida o usuario autenticado a partir do header Authorization.
// Lanca ApiError(401) se nao houver token valido.
function getAuthUser(req) {
  const authHeader = req.headers.get("authorization") || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new ApiError("Nao autenticado.", 401);
  }

  const payload = verifyToken(token);
  if (!payload) {
    throw new ApiError("Token invalido ou expirado.", 401);
  }

  return payload; // { userId, papel, email, nome }
}

// Retorna o usuario autenticado ou null, sem lancar erro (rotas publicas
// que mudam de comportamento quando ha usuario logado).
function getAuthUserOptional(req) {
  try {
    return getAuthUser(req);
  } catch (err) {
    return null;
  }
}

function requireRole(user, ...papeis) {
  if (!papeis.includes(user.papel)) {
    throw new ApiError("Acesso negado para o perfil atual.", 403);
  }
}

module.exports = { getAuthUser, getAuthUserOptional, requireRole };
