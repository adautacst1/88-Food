const prisma = require("@/lib/prisma");

const clienteRepository = {
  findById(id) {
    return prisma.cliente.findUnique({ where: { id }, include: { user: true } });
  },
  findByUserId(userId) {
    return prisma.cliente.findUnique({ where: { userId }, include: { user: true } });
  },
  findMany({ where, skip, take }) {
    return prisma.cliente.findMany({
      where,
      skip,
      take,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });
  },
  count(where) {
    return prisma.cliente.count({ where });
  },
  delete(id) {
    return prisma.cliente.delete({ where: { id } });
  },
};

module.exports = clienteRepository;
