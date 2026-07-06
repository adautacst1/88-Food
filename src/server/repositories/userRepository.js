const prisma = require("@/lib/prisma");

const userRepository = {
  findByEmail(email) {
    return prisma.user.findUnique({ where: { email } });
  },
  findById(id) {
    return prisma.user.findUnique({
      where: { id },
      include: { cliente: true, restaurante: true },
    });
  },
  create(data) {
    return prisma.user.create({ data });
  },
  updateStatus(id, status) {
    return prisma.user.update({ where: { id }, data: { status } });
  },
  delete(id) {
    return prisma.user.delete({ where: { id } });
  },
};

module.exports = userRepository;
