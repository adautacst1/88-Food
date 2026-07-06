// Schemas de validacao (Zod) para os principais payloads da API.
const { z } = require("zod");

const registerClienteSchema = z.object({
  nome: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
  email: z.string().email("E-mail invalido."),
  senha: z.string().min(6, "Senha deve ter ao menos 6 caracteres."),
  telefone: z.string().optional(),
  endereco: z.string().optional(),
});

const registerRestauranteSchema = z.object({
  nome: z.string().min(2, "Nome do responsavel deve ter ao menos 2 caracteres."),
  email: z.string().email("E-mail invalido."),
  senha: z.string().min(6, "Senha deve ter ao menos 6 caracteres."),
  nomeRestaurante: z.string().min(2, "Nome do restaurante e obrigatorio."),
  descricao: z.string().optional(),
  telefone: z.string().optional(),
  endereco: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email("E-mail invalido."),
  senha: z.string().min(1, "Senha e obrigatoria."),
});

const updateRestauranteSchema = z.object({
  nome: z.string().min(2).optional(),
  descricao: z.string().optional(),
  telefone: z.string().optional(),
  endereco: z.string().optional(),
  // "status" so pode ser alterado por ADMIN (ex: bloquear/desbloquear).
  // A verificacao de quem pode enviar este campo acontece no service.
  status: z.enum(["PENDENTE", "APROVADO", "REJEITADO", "BLOQUEADO"]).optional(),
});

const rejeitarRestauranteSchema = z.object({
  motivoRejeicao: z.string().optional(),
});

const createProdutoSchema = z.object({
  categoriaId: z.number().int().positive(),
  nome: z.string().min(2, "Nome do produto e obrigatorio."),
  descricao: z.string().optional(),
  preco: z.number().positive("Preco deve ser maior que zero."),
  disponivel: z.boolean().optional(),
  imagemUrl: z.string().optional(),
});

const updateProdutoSchema = z.object({
  categoriaId: z.number().int().positive().optional(),
  nome: z.string().min(2).optional(),
  descricao: z.string().optional(),
  preco: z.number().positive().optional(),
  disponivel: z.boolean().optional(),
  imagemUrl: z.string().optional(),
});

const createCategoriaSchema = z.object({
  nome: z.string().min(2, "Nome da categoria e obrigatorio."),
  descricao: z.string().optional(),
  ativo: z.boolean().optional(),
});

const updateCategoriaSchema = z.object({
  nome: z.string().min(2).optional(),
  descricao: z.string().optional(),
  ativo: z.boolean().optional(),
});

const createPedidoSchema = z.object({
  observacao: z.string().optional(),
  itens: z
    .array(
      z.object({
        produtoId: z.number().int().positive(),
        quantidade: z.number().int().positive(),
      })
    )
    .min(1, "O pedido deve conter ao menos um item."),
});

const updatePedidoStatusSchema = z.object({
  status: z.enum(["RECEBIDO", "EM_PREPARO", "EM_ROTA", "ENTREGUE", "CANCELADO"]),
});

const bloquearClienteSchema = z.object({
  bloqueado: z.boolean(),
});

// Executa um schema Zod e lanca ApiError(400) formatado se invalido.
function validate(schema, data) {
  const { ApiError } = require("./apiResponse");
  const result = schema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0];
    throw new ApiError(
      firstError ? firstError.message : "Dados invalidos.",
      400
    );
  }
  return result.data;
}

module.exports = {
  validate,
  registerClienteSchema,
  registerRestauranteSchema,
  loginSchema,
  updateRestauranteSchema,
  rejeitarRestauranteSchema,
  createProdutoSchema,
  updateProdutoSchema,
  createCategoriaSchema,
  updateCategoriaSchema,
  createPedidoSchema,
  updatePedidoStatusSchema,
  bloquearClienteSchema,
};
