const prisma = require("@/lib/prisma");

const pedidoRepository = {
  findById(id) {
    return prisma.pedido.findUnique({
      where: { id },
      include: {
        itens: { include: { produto: true } },
        cliente: { include: { user: true } },
        restaurante: true,
      },
    });
  },
  findMany({ where, skip, take }) {
    return prisma.pedido.findMany({
      where,
      skip,
      take,
      include: { itens: { include: { produto: true } }, restaurante: true },
      orderBy: { createdAt: "desc" },
    });
  },
  count(where) {
    return prisma.pedido.count({ where });
  },
  create(data) {
    return prisma.pedido.create({
      data,
      include: { itens: { include: { produto: true } } },
    });
  },
  updateStatus(id, status) {
    return prisma.pedido.update({ where: { id }, data: { status } });
  },
  findManyByRestauranteAndStatus(restauranteId, statusList) {
    return prisma.pedido.findMany({
      where: { restauranteId, status: { in: statusList } },
      include: { itens: true },
    });
  },
};

module.exports = pedidoRepository;
