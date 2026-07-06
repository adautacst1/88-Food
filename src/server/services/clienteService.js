const clienteRepository = require("../repositories/clienteRepository");
const userRepository = require("../repositories/userRepository");
const { ApiError } = require("@/lib/apiResponse");

function sanitize(cliente) {
  if (!cliente) return cliente;
  const { user, ...rest } = cliente;
  return {
    ...rest,
    email: user?.email,
    status: user?.status,
  };
}

const clienteService = {
  async list({ nome, email, page, limit }) {
    const where = {};
    if (nome) where.nome = { contains: nome };
    if (email) where.user = { email: { contains: email } };

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      clienteRepository.findMany({ where, skip, take: limit }),
      clienteRepository.count(where),
    ]);

    return {
      items: items.map(sanitize),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  },

  async getById(id) {
    const cliente = await clienteRepository.findById(id);
    if (!cliente) {
      throw new ApiError("Cliente nao encontrado.", 404);
    }
    return sanitize(cliente);
  },

  async delete(id) {
    const cliente = await clienteRepository.findById(id);
    if (!cliente) {
      throw new ApiError("Cliente nao encontrado.", 404);
    }
    await userRepository.delete(cliente.userId);
  },

  async bloquear(id, bloqueado) {
    const cliente = await clienteRepository.findById(id);
    if (!cliente) {
      throw new ApiError("Cliente nao encontrado.", 404);
    }
    await userRepository.updateStatus(cliente.userId, bloqueado ? "BLOQUEADO" : "ATIVO");
    const atualizado = await clienteRepository.findById(id);
    return sanitize(atualizado);
  },
};

module.exports = clienteService;
