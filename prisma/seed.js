const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function hash(senha) {
  return bcrypt.hash(senha, 10);
}

async function main() {
  console.log("Iniciando seed do 88 Food...");

  // Limpa os dados existentes antes de recriar, respeitando a ordem das
  // relacoes (filhos antes dos pais), para evitar duplicidade ao rodar o
  // seed mais de uma vez.
  await prisma.itemPedido.deleteMany();
  await prisma.pedido.deleteMany();
  await prisma.produto.deleteMany();
  await prisma.categoria.deleteMany();
  await prisma.restaurante.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.user.deleteMany();

  const senhaPadrao = await hash("123456");

  // ADMIN
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@88food.com" },
    update: {},
    create: {
      nome: "Administrador 88 Food",
      email: "admin@88food.com",
      senhaHash: senhaPadrao,
      papel: "ADMIN",
      status: "ATIVO",
    },
  });

  // CLIENTES
  const cliente1User = await prisma.user.upsert({
    where: { email: "cliente@88food.com" },
    update: {},
    create: {
      nome: "Maria Cliente",
      email: "cliente@88food.com",
      senhaHash: senhaPadrao,
      papel: "CLIENTE",
      status: "ATIVO",
      cliente: {
        create: {
          nome: "Maria Cliente",
          telefone: "(85) 99999-0001",
          endereco: "Rua das Flores, 123 - Fortaleza/CE",
        },
      },
    },
    include: { cliente: true },
  });

  const cliente2User = await prisma.user.upsert({
    where: { email: "cliente2@88food.com" },
    update: {},
    create: {
      nome: "Joao Cliente",
      email: "cliente2@88food.com",
      senhaHash: senhaPadrao,
      papel: "CLIENTE",
      status: "ATIVO",
      cliente: {
        create: {
          nome: "Joao Cliente",
          telefone: "(85) 99999-0002",
          endereco: "Av. Beira Mar, 456 - Fortaleza/CE",
        },
      },
    },
    include: { cliente: true },
  });

  // RESTAURANTES
  const restAprovadoUser = await prisma.user.upsert({
    where: { email: "restaurante@88food.com" },
    update: {},
    create: {
      nome: "Dono Burger House",
      email: "restaurante@88food.com",
      senhaHash: senhaPadrao,
      papel: "RESTAURANTE",
      status: "ATIVO",
      restaurante: {
        create: {
          nome: "Burger House",
          descricao: "Hamburgueria artesanal com ingredientes selecionados.",
          telefone: "(85) 3333-1111",
          endereco: "Rua dos Lanches, 10 - Fortaleza/CE",
          status: "APROVADO",
        },
      },
    },
    include: { restaurante: true },
  });

  const restAprovado2User = await prisma.user.upsert({
    where: { email: "restaurante2@88food.com" },
    update: {},
    create: {
      nome: "Dona Doce Vida",
      email: "restaurante2@88food.com",
      senhaHash: senhaPadrao,
      papel: "RESTAURANTE",
      status: "ATIVO",
      restaurante: {
        create: {
          nome: "Doce Vida Confeitaria",
          descricao: "Doces e sobremesas artesanais.",
          telefone: "(85) 3333-2222",
          endereco: "Rua Doce, 55 - Fortaleza/CE",
          status: "APROVADO",
        },
      },
    },
    include: { restaurante: true },
  });

  const restPendenteUser = await prisma.user.upsert({
    where: { email: "pendente@88food.com" },
    update: {},
    create: {
      nome: "Dono Sabor Saudavel",
      email: "pendente@88food.com",
      senhaHash: senhaPadrao,
      papel: "RESTAURANTE",
      status: "ATIVO",
      restaurante: {
        create: {
          nome: "Sabor Saudavel",
          descricao: "Comida saudavel e fitness.",
          telefone: "(85) 3333-3333",
          endereco: "Av. Saudavel, 77 - Fortaleza/CE",
          status: "PENDENTE",
        },
      },
    },
    include: { restaurante: true },
  });

  const restRejeitadoUser = await prisma.user.upsert({
    where: { email: "rejeitado@88food.com" },
    update: {},
    create: {
      nome: "Dono Fast Food Antigo",
      email: "rejeitado@88food.com",
      senhaHash: senhaPadrao,
      papel: "RESTAURANTE",
      status: "ATIVO",
      restaurante: {
        create: {
          nome: "Fast Food Antigo",
          descricao: "Cadastro nao aprovado por documentacao incompleta.",
          telefone: "(85) 3333-4444",
          endereco: "Rua Velha, 99 - Fortaleza/CE",
          status: "REJEITADO",
          motivoRejeicao: "Documentacao sanitaria incompleta.",
        },
      },
    },
    include: { restaurante: true },
  });

  // CATEGORIAS
  const categoriasData = [
    { nome: "Lanches", descricao: "Hamburgueres, sanduiches e afins" },
    { nome: "Bebidas", descricao: "Sucos, refrigerantes e bebidas em geral" },
    { nome: "Doces", descricao: "Sobremesas e doces" },
    { nome: "Saudavel", descricao: "Opcoes fitness e saudaveis" },
  ];

  const categorias = {};
  for (const c of categoriasData) {
    categorias[c.nome] = await prisma.categoria.upsert({
      where: { nome: c.nome },
      update: {},
      create: c,
    });
  }

  // PRODUTOS - Burger House
  const burgerHouse = restAprovadoUser.restaurante;
  const produtosBurger = await Promise.all([
    prisma.produto.create({
      data: {
        restauranteId: burgerHouse.id,
        categoriaId: categorias["Lanches"].id,
        nome: "X-Burger Artesanal",
        descricao: "Pao brioche, blend 160g, queijo cheddar e molho especial.",
        preco: 24.9,
        disponivel: true,
      },
    }),
    prisma.produto.create({
      data: {
        restauranteId: burgerHouse.id,
        categoriaId: categorias["Lanches"].id,
        nome: "X-Bacon Duplo",
        descricao: "Dois blends, bacon crocante e cheddar.",
        preco: 29.9,
        disponivel: true,
      },
    }),
    prisma.produto.create({
      data: {
        restauranteId: burgerHouse.id,
        categoriaId: categorias["Bebidas"].id,
        nome: "Refrigerante Lata",
        descricao: "Lata 350ml gelada.",
        preco: 6.5,
        disponivel: true,
      },
    }),
  ]);

  // PRODUTOS - Doce Vida
  const doceVida = restAprovado2User.restaurante;
  const produtosDoce = await Promise.all([
    prisma.produto.create({
      data: {
        restauranteId: doceVida.id,
        categoriaId: categorias["Doces"].id,
        nome: "Brownie com Sorvete",
        descricao: "Brownie quente com sorvete de creme.",
        preco: 18.0,
        disponivel: true,
      },
    }),
    prisma.produto.create({
      data: {
        restauranteId: doceVida.id,
        categoriaId: categorias["Doces"].id,
        nome: "Torta de Limao",
        descricao: "Fatia de torta de limao com merengue.",
        preco: 14.5,
        disponivel: true,
      },
    }),
    prisma.produto.create({
      data: {
        restauranteId: doceVida.id,
        categoriaId: categorias["Saudavel"].id,
        nome: "Salada de Frutas",
        descricao: "Mix de frutas frescas da estacao.",
        preco: 12.0,
        disponivel: true,
      },
    }),
  ]);

  // PEDIDOS
  const cliente1 = cliente1User.cliente;
  const cliente2 = cliente2User.cliente;

  const pedido1Itens = [
    { produto: produtosBurger[0], quantidade: 2 },
    { produto: produtosBurger[2], quantidade: 2 },
  ];
  const pedido1Total = pedido1Itens.reduce(
    (acc, i) => acc + i.produto.preco * i.quantidade,
    0
  );
  await prisma.pedido.create({
    data: {
      clienteId: cliente1.id,
      restauranteId: burgerHouse.id,
      status: "ENTREGUE",
      valorTotal: pedido1Total,
      itens: {
        create: pedido1Itens.map((i) => ({
          produtoId: i.produto.id,
          quantidade: i.quantidade,
          precoUnitario: i.produto.preco,
          subtotal: i.produto.preco * i.quantidade,
        })),
      },
    },
  });

  const pedido2Itens = [{ produto: produtosBurger[1], quantidade: 1 }];
  const pedido2Total = pedido2Itens.reduce(
    (acc, i) => acc + i.produto.preco * i.quantidade,
    0
  );
  await prisma.pedido.create({
    data: {
      clienteId: cliente2.id,
      restauranteId: burgerHouse.id,
      status: "EM_PREPARO",
      valorTotal: pedido2Total,
      itens: {
        create: pedido2Itens.map((i) => ({
          produtoId: i.produto.id,
          quantidade: i.quantidade,
          precoUnitario: i.produto.preco,
          subtotal: i.produto.preco * i.quantidade,
        })),
      },
    },
  });

  const pedido3Itens = [
    { produto: produtosDoce[0], quantidade: 1 },
    { produto: produtosDoce[2], quantidade: 1 },
  ];
  const pedido3Total = pedido3Itens.reduce(
    (acc, i) => acc + i.produto.preco * i.quantidade,
    0
  );
  await prisma.pedido.create({
    data: {
      clienteId: cliente1.id,
      restauranteId: doceVida.id,
      status: "RECEBIDO",
      valorTotal: pedido3Total,
      observacao: "Sem talheres, por favor.",
      itens: {
        create: pedido3Itens.map((i) => ({
          produtoId: i.produto.id,
          quantidade: i.quantidade,
          precoUnitario: i.produto.preco,
          subtotal: i.produto.preco * i.quantidade,
        })),
      },
    },
  });

  console.log("Seed concluido com sucesso.");
  console.log({
    admin: adminUser.email,
    clientes: [cliente1User.email, cliente2User.email],
    restaurantes: [
      restAprovadoUser.email,
      restAprovado2User.email,
      restPendenteUser.email,
      restRejeitadoUser.email,
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
