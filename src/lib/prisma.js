const { PrismaClient } = require("@prisma/client");

// Evita multiplas instancias do PrismaClient em modo de desenvolvimento
// (hot-reload do Next.js recarrega modulos com frequencia).
const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

module.exports = prisma;
