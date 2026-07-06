const pedidoRepository = require("../repositories/pedidoRepository");
const clienteRepository = require("../repositories/clienteRepository");
const restauranteRepository = require("../repositories/restauranteRepository");
const produtoRepository = require("../repositories/produtoRepository");
const prisma = require("@/lib/prisma");
const { ApiError } = require("@/lib/apiResponse");

const pedidoService = {
  async list({ status, page, limit, authUser }) {
    const where = {};
    if (status) where.status = status;

    if (authUser.papel === "CLIENTE") {
      const cliente = await clienteRepository.findByUserId(authUser.userId);
      if (!cliente) throw new ApiError("Perfil de cliente nao encontrado.", 403);
      where.clienteId = cliente.id;
    } else if (authUser.papel === "RESTAURANTE") {
      const restaurante = await restauranteRepository.findByUserId(authUser.userId);
      if (!restaurante) throw new ApiError("Perfil de restaurante nao encontrado.", 403);
      where.restauranteId = restaurante.id;
    }
    // ADMIN ve tudo, sem filtro adicional.

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      pedidoRepository.findMany({ where, skip, take: limit }),
      pedidoRepository.count(where),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  },

  async create({ itens, observacao }, authUser) {
    const cliente = await clienteRepository.findByUserId(authUser.userId);
    if (!cliente) {
      throw new ApiError("Perfil de cliente nao encontrado para este usuario.", 403);
    }

    const produtoIds = itens.map((i) => i.produtoId);
    const produtos = await Promise.all(
      produtoIds.map((id) => produtoRepository.findById(id))
    );

    produtos.forEach((p, idx) => {
      if (!p) {
        throw new ApiError(`Produto ${produtoIds[idx]} nao encontrado.`, 404);
      }
      if (!p.disponivel) {
        throw new ApiError(`Produto "${p.nome}" nao esta disponivel no momento.`, 400);
      }
    });

    const restauranteIds = new Set(produtos.map((p) => p.restauranteId));
    if (restauranteIds.size > 1) {
      throw new ApiError(
        "Todos os produtos do pedido devem pertencer ao mesmo restaurante.",
        400
      );
    }
    const restauranteId = produtos[0].restauranteId;

    const restaurante = await restauranteRepository.findById(restauranteId);
    if (!restaurante || restaurante.status !== "APROVADO") {
      throw new ApiError("Restaurante indisponivel para pedidos no momento.", 400);
    }

    // O backend recalcula precos e total; nunca confia em valores do frontend.
    let valorTotal = 0;
    const itensData = itens.map((item) => {
      const produto = produtos.find((p) => p.id === item.produtoId);
      const subtotal = produto.preco * item.quantidade;
      valorTotal += subtotal;
      return {
        produtoId: produto.id,
        quantidade: item.quantidade,
        precoUnitario: produto.preco,
        subtotal,
      };
    });

    const pedido = await pedidoRepository.create({
      clienteId: cliente.id,
      restauranteId,
      status: "RECEBIDO",
      valorTotal,
      observacao,
      itens: { create: itensData },
    });

    return pedido;
  },

  async getById(id, authUser) {
    const pedido = await pedidoRepository.findById(id);
    if (!pedido) {
      throw new ApiError("Pedido nao encontrado.", 404);
    }

    if (authUser.papel === "CLIENTE") {
      const cliente = await clienteRepository.findByUserId(authUser.userId);
      if (!cliente || cliente.id !== pedido.clienteId) {
        throw new ApiError("Voce nao tem acesso a este pedido.", 403);
      }
    } else if (authUser.papel === "RESTAURANTE") {
      const restaurante = await restauranteRepository.findByUserId(authUser.userId);
      if (!restaurante || restaurante.id !== pedido.restauranteId) {
        throw new ApiError("Voce nao tem acesso a este pedido.", 403);
      }
    }

    return pedido;
  },

  async updateStatus(id, status, authUser) {
    const pedido = await pedidoRepository.findById(id);
    if (!pedido) {
      throw new ApiError("Pedido nao encontrado.", 404);
    }

    if (authUser.papel === "RESTAURANTE") {
      const restaurante = await restauranteRepository.findByUserId(authUser.userId);
      if (!restaurante || restaurante.id !== pedido.restauranteId) {
        throw new ApiError("Voce so pode atualizar pedidos do seu restaurante.", 403);
      }
    } else if (authUser.papel !== "ADMIN") {
      throw new ApiError("Apenas o restaurante responsavel ou o administrador podem atualizar o status.", 403);
    }

    await pedidoRepository.updateStatus(id, status);
    return pedidoRepository.findById(id);
  },
};

module.exports = pedidoService;
