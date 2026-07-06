const prisma = require("@/lib/prisma");

const produtoRepository = {
  findById(id) {
    return prisma.produto.findUnique({
      where: { id },
      include: { restaurante: true, categoria: true },
    });
  },
  findMany({ where, skip, take }) {
    return prisma.produto.findMany({
      where,
      skip,
      take,
      include: { restaurante: true, categoria: true },
      orderBy: { createdAt: "desc" },
    });
  },
  count(where) {
    return prisma.produto.count({ where });
  },
  create(data) {
    return prisma.produto.create({ data });
  },
  update(id, data) {
    return prisma.produto.update({ where: { id }, data });
  },
  delete(id) {
    return prisma.produto.delete({ where: { id } });
  },
};

module.exports = produtoRepository;
