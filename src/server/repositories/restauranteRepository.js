const prisma = require("@/lib/prisma");

const restauranteRepository = {
  findById(id) {
    return prisma.restaurante.findUnique({ where: { id }, include: { user: true } });
  },
  findByUserId(userId) {
    return prisma.restaurante.findUnique({ where: { userId }, include: { user: true } });
  },
  findMany({ where, skip, take }) {
    return prisma.restaurante.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });
  },
  count(where) {
    return prisma.restaurante.count({ where });
  },
  create(data) {
    return prisma.restaurante.create({ data });
  },
  update(id, data) {
    return prisma.restaurante.update({ where: { id }, data });
  },
  delete(id) {
    return prisma.restaurante.delete({ where: { id } });
  },
};

module.exports = restauranteRepository;
