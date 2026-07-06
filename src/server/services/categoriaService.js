const categoriaRepository = require("../repositories/categoriaRepository");
const { ApiError } = require("@/lib/apiResponse");

const categoriaService = {
  async list(ativo) {
    const where = {};
    if (ativo !== undefined) where.ativo = ativo;
    return categoriaRepository.findMany(where);
  },

  async create(data) {
    const existente = await categoriaRepository.findByNome(data.nome);
    if (existente) {
      throw new ApiError("Ja existe uma categoria com este nome.", 409);
    }
    return categoriaRepository.create(data);
  },

  async update(id, data) {
    const categoria = await categoriaRepository.findById(id);
    if (!categoria) {
      throw new ApiError("Categoria nao encontrada.", 404);
    }
    if (data.nome) {
      const existente = await categoriaRepository.findByNome(data.nome);
      if (existente && existente.id !== id) {
        throw new ApiError("Ja existe uma categoria com este nome.", 409);
      }
    }
    return categoriaRepository.update(id, data);
  },

  async delete(id) {
    const categoria = await categoriaRepository.findById(id);
    if (!categoria) {
      throw new ApiError("Categoria nao encontrada.", 404);
    }
    const totalProdutos = await categoriaRepository.countProdutos(id);
    if (totalProdutos > 0) {
      throw new ApiError(
        "Nao e possivel excluir: existem produtos associados a esta categoria. Desative-a em vez de excluir.",
        409
      );
    }
    await categoriaRepository.delete(id);
  },
};

module.exports = categoriaService;
