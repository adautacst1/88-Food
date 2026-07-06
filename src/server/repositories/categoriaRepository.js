const prisma = require("@/lib/prisma");

const categoriaRepository = {
  findById(id) {
    return prisma.categoria.findUnique({ where: { id } });
  },
  findByNome(nome) {
    return prisma.categoria.findUnique({ where: { nome } });
  },
  findMany(where) {
    return prisma.categoria.findMany({ where, orderBy: { nome: "asc" } });
  },
  create(data) {
    return prisma.categoria.create({ data });
  },
  update(id, data) {
    return prisma.categoria.update({ where: { id }, data });
  },
  delete(id) {
    return prisma.categoria.delete({ where: { id } });
  },
  countProdutos(categoriaId) {
    return prisma.produto.count({ where: { categoriaId } });
  },
};

module.exports = categoriaRepository;
