const bcrypt = require("bcryptjs");
const restauranteRepository = require("../repositories/restauranteRepository");
const userRepository = require("../repositories/userRepository");
const pedidoRepository = require("../repositories/pedidoRepository");
const produtoRepository = require("../repositories/produtoRepository");
const prisma = require("@/lib/prisma");
const { ApiError } = require("@/lib/apiResponse");

const restauranteService = {
  async list({ nome, status, page, limit, authUser }) {
    const where = {};

    if (nome) {
      where.nome = { contains: nome };
    }

    // Publico e cliente so enxergam restaurantes aprovados. Admin pode
    // filtrar por qualquer status (ou ver todos, se nao informado).
    if (authUser && authUser.papel === "ADMIN") {
      if (status) where.status = status;
    } else {
      where.status = "APROVADO";
    }

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      restauranteRepository.findMany({ where, skip, take: limit }),
      restauranteRepository.count(where),
    ]);

    return {
      items: items.map(sanitize),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  },

  async getById(id, authUser) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }

    const isDono = authUser && authUser.userId === restaurante.userId;
    const isAdmin = authUser && authUser.papel === "ADMIN";

    if (restaurante.status !== "APROVADO" && !isDono && !isAdmin) {
      throw new ApiError("Restaurante nao disponivel.", 403);
    }

    return sanitize(restaurante);
  },

  // Criacao direta por ADMIN (cria usuario + restaurante ja aprovado).
  async createByAdmin({ nome, email, senha, nomeRestaurante, descricao, telefone, endereco }) {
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
            status: "APROVADO",
          },
        },
      },
      include: { restaurante: true },
    });

    return sanitize(user.restaurante);
  },

  async update(id, data, authUser) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }

    const isDono = authUser.userId === restaurante.userId;
    const isAdmin = authUser.papel === "ADMIN";
    if (!isDono && !isAdmin) {
      throw new ApiError("Voce nao tem permissao para editar este restaurante.", 403);
    }

    // Apenas o ADMIN pode alterar o status diretamente por esta rota
    // (bloquear/desbloquear). O dono do restaurante nunca pode se auto-aprovar.
    const payload = { ...data };
    if (payload.status !== undefined && !isAdmin) {
      delete payload.status;
    }

    const atualizado = await restauranteRepository.update(id, payload);
    return sanitize(atualizado);
  },

  async delete(id) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }
    await restauranteRepository.delete(id);
  },

  async aprovar(id) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }
    const atualizado = await restauranteRepository.update(id, {
      status: "APROVADO",
      motivoRejeicao: null,
    });
    return sanitize(atualizado);
  },

  async rejeitar(id, motivoRejeicao) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }
    const atualizado = await restauranteRepository.update(id, {
      status: "REJEITADO",
      motivoRejeicao: motivoRejeicao || null,
    });
    return sanitize(atualizado);
  },

  // Analytics de um restaurante especifico. Regras de acesso:
  // - ADMIN pode consultar as analises de qualquer restaurante.
  // - RESTAURANTE so pode consultar as proprias analises (mesma logica ja
  //   usada em update/getById).
  // - CLIENTE nunca chega aqui: o controller ja bloqueia via withAuth com
  //   os papeis permitidos.
  async getAnalytics(id, authUser) {
    const restaurante = await restauranteRepository.findById(id);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }

    const isDono = authUser.userId === restaurante.userId;
    const isAdmin = authUser.papel === "ADMIN";
    if (!isDono && !isAdmin) {
      throw new ApiError("Voce nao tem permissao para ver as analises deste restaurante.", 403);
    }

    const [pedidos, totalProdutos] = await Promise.all([
      pedidoRepository.findMany({ where: { restauranteId: id }, skip: 0, take: 500 }),
      produtoRepository.count({ restauranteId: id }),
    ]);

    const totalPedidos = pedidos.length;
    const faturamentoTotal = pedidos.reduce((acc, p) => acc + p.valorTotal, 0);

    const pedidosPorStatus = {};
    pedidos.forEach((p) => {
      pedidosPorStatus[p.status] = (pedidosPorStatus[p.status] || 0) + 1;
    });

    const vendasPorDiaMapa = {};
    pedidos.forEach((p) => {
      const dia = new Date(p.createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      vendasPorDiaMapa[dia] = (vendasPorDiaMapa[dia] || 0) + p.valorTotal;
    });
    const vendasPorDiaEntradas = Object.entries(vendasPorDiaMapa).slice(-7);

    const produtosMaisVendidosMapa = {};
    pedidos.forEach((pedido) => {
      pedido.itens?.forEach((item) => {
        const nome = item.produto?.nome || `Produto ${item.produtoId}`;
        produtosMaisVendidosMapa[nome] = (produtosMaisVendidosMapa[nome] || 0) + item.quantidade;
      });
    });
    const produtosMaisVendidosLista = Object.entries(produtosMaisVendidosMapa)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const maxVendido = produtosMaisVendidosLista[0]?.[1] || 1;

    return {
      restaurante: sanitize(restaurante),
      totalPedidos,
      faturamentoTotal,
      totalProdutos,
      pedidosPorStatus,
      vendasPorDia: {
        labels: vendasPorDiaEntradas.map(([d]) => d),
        series: vendasPorDiaEntradas.map(([, v]) => v),
      },
      produtosMaisVendidos: produtosMaisVendidosLista.map(([nome, quantidade]) => ({
        nome,
        quantidade,
        percentual: Math.round((quantidade / maxVendido) * 100),
      })),
    };
  },
};

function sanitize(restaurante) {
  if (!restaurante) return restaurante;
  const { user, ...rest } = restaurante;
  return rest;
}

module.exports = restauranteService;
