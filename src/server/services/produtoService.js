const produtoRepository = require("../repositories/produtoRepository");
const restauranteRepository = require("../repositories/restauranteRepository");
const categoriaRepository = require("../repositories/categoriaRepository");
const { ApiError } = require("@/lib/apiResponse");

const produtoService = {
  async list({ restauranteId, categoriaId, nome, disponivel, page, limit }) {
    // A listagem publica de produtos so deve exibir itens de restaurantes
    // APROVADOS. Como apenas restaurantes aprovados conseguem fazer login
    // (ver authService.login), isso nao bloqueia o proprio restaurante de
    // gerenciar seus produtos no painel.
    const where = {
      restaurante: {
        status: "APROVADO",
      },
    };
    if (restauranteId) where.restauranteId = restauranteId;
    if (categoriaId) where.categoriaId = categoriaId;
    if (nome) where.nome = { contains: nome };
    if (disponivel !== undefined) where.disponivel = disponivel;

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      produtoRepository.findMany({ where, skip, take: limit }),
      produtoRepository.count(where),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  },

  async listByRestaurante(restauranteId, disponivel) {
    const restaurante = await restauranteRepository.findById(restauranteId);
    if (!restaurante) {
      throw new ApiError("Restaurante nao encontrado.", 404);
    }

    // Rota publica: cardapio so pode ser consultado se o restaurante
    // estiver aprovado.
    if (restaurante.status !== "APROVADO") {
      throw new ApiError("Restaurante nao disponivel.", 403);
    }

    const where = { restauranteId };
    if (disponivel !== undefined) where.disponivel = disponivel;
    return produtoRepository.findMany({ where, skip: 0, take: 200 });
  },

  async getById(id) {
    const produto = await produtoRepository.findById(id);
    if (!produto) {
      throw new ApiError("Produto nao encontrado.", 404);
    }
    return produto;
  },

  async create(data, authUser) {
    const restaurante = await restauranteRepository.findByUserId(authUser.userId);
    if (!restaurante) {
      throw new ApiError("Perfil de restaurante nao encontrado para este usuario.", 403);
    }
    if (restaurante.status !== "APROVADO") {
      throw new ApiError("Apenas restaurantes aprovados podem cadastrar produtos.", 403);
    }

    const categoria = await categoriaRepository.findById(data.categoriaId);
    if (!categoria) {
      throw new ApiError("Categoria informada nao existe.", 400);
    }

    return produtoRepository.create({
      ...data,
      restauranteId: restaurante.id,
    });
  },

  async update(id, data, authUser) {
    const produto = await produtoRepository.findById(id);
    if (!produto) {
      throw new ApiError("Produto nao encontrado.", 404);
    }

    const restaurante = await restauranteRepository.findByUserId(authUser.userId);
    if (!restaurante || restaurante.id !== produto.restauranteId) {
      throw new ApiError("Voce so pode editar produtos do seu proprio restaurante.", 403);
    }

    if (data.categoriaId) {
      const categoria = await categoriaRepository.findById(data.categoriaId);
      if (!categoria) {
        throw new ApiError("Categoria informada nao existe.", 400);
      }
    }

    return produtoRepository.update(id, data);
  },

  async delete(id, authUser) {
    const produto = await produtoRepository.findById(id);
    if (!produto) {
      throw new ApiError("Produto nao encontrado.", 404);
    }

    const restaurante = await restauranteRepository.findByUserId(authUser.userId);
    if (!restaurante || restaurante.id !== produto.restauranteId) {
      throw new ApiError("Voce so pode excluir produtos do seu proprio restaurante.", 403);
    }

    await produtoRepository.delete(id);
  },
};

module.exports = produtoService;
