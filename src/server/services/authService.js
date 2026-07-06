const bcrypt = require("bcryptjs");
const userRepository = require("../repositories/userRepository");
const prisma = require("@/lib/prisma");
const { signToken } = require("@/lib/jwt");
const { ApiError } = require("@/lib/apiResponse");

function sanitizeUser(user) {
  const { senhaHash, ...rest } = user;
  return rest;
}

const authService = {
  async registerCliente({ nome, email, senha, telefone, endereco }) {
    const existente = await userRepository.findByEmail(email);
    if (existente) {
      throw new ApiError("Ja existe uma conta cadastrada com este e-mail.", 409);
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const user = await prisma.user.create({
      data: {
        nome,
        email,
        senhaHash,
        papel: "CLIENTE",
        status: "ATIVO",
        cliente: {
          create: { nome, telefone, endereco },
        },
      },
      include: { cliente: true },
    });

    return sanitizeUser(user);
  },

  async registerRestaurante({
    nome,
    email,
    senha,
    nomeRestaurante,
    descricao,
    telefone,
    endereco,
  }) {
    const existente = await userRepository.findByEmail(email);
    if (existente) {
      throw new ApiError("Ja existe uma conta cadastrada com este e-mail.", 409);
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const user = await prisma.user.create({
      data: {
        nome,
        email,
        senhaHash,
        papel: "RESTAURANTE",
        status: "ATIVO",
        restaurante: {
          create: {
            nome: nomeRestaurante,
            descricao,
            telefone,
            endereco,
            status: "PENDENTE",
          },
        },
      },
      include: { restaurante: true },
    });

    return sanitizeUser(user);
  },

  async login({ email, senha }) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError("E-mail ou senha invalidos.", 401);
    }

    const senhaCorreta = await bcrypt.compare(senha, user.senhaHash);
    if (!senhaCorreta) {
      throw new ApiError("E-mail ou senha invalidos.", 401);
    }

    if (user.status === "BLOQUEADO") {
      throw new ApiError("Usuario bloqueado. Entre em contato com o suporte.", 403);
    }

    if (user.papel === "RESTAURANTE") {
      const restaurante = await prisma.restaurante.findUnique({ where: { userId: user.id } });
      if (!restaurante || restaurante.status !== "APROVADO") {
        const situacao = restaurante ? restaurante.status.toLowerCase() : "desconhecida";
        throw new ApiError(
          `Restaurante com cadastro ${situacao}. Aguarde aprovacao do administrador.`,
          403
        );
      }
    }

    const token = signToken({
      userId: user.id,
      papel: user.papel,
      email: user.email,
      nome: user.nome,
    });

    return { token, user: sanitizeUser(user) };
  },

  async me(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new ApiError("Usuario nao encontrado.", 404);
    }
    return sanitizeUser(user);
  },
};

module.exports = authService;
