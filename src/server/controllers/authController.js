const authService = require("../services/authService");
const { withAuth } = require("../middlewares/withAuth");
const {
  validate,
  registerClienteSchema,
  registerRestauranteSchema,
  loginSchema,
} = require("@/lib/validations");

const authController = {
  async registerCliente(req) {
    const body = await req.json();
    const data = validate(registerClienteSchema, body);
    return authService.registerCliente(data);
  },

  async registerRestaurante(req) {
    const body = await req.json();
    const data = validate(registerRestauranteSchema, body);
    return authService.registerRestaurante(data);
  },

  async login(req) {
    const body = await req.json();
    const data = validate(loginSchema, body);
    return authService.login(data);
  },

  async me(req) {
    const authUser = withAuth(req);
    return authService.me(authUser.userId);
  },
};

module.exports = authController;
