// Helpers para padronizar respostas JSON da API (sucesso e erro).
const { NextResponse } = require("next/server");

class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

function ok(data, statusCode = 200) {
  return NextResponse.json(data, { status: statusCode });
}

function created(data) {
  return NextResponse.json(data, { status: 201 });
}

function noContent() {
  return new NextResponse(null, { status: 204 });
}

function errorResponse(message, statusCode = 500) {
  return NextResponse.json({ message, statusCode }, { status: statusCode });
}

// Envolve um handler de rota e converte erros lancados (ApiError ou nao)
// em respostas JSON padronizadas, evitando vazar stack traces ao cliente.
function withErrorHandling(handler) {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof ApiError) {
        return errorResponse(err.message, err.statusCode);
      }
      console.error("Erro inesperado na API:", err);
      return errorResponse("Erro interno do servidor.", 500);
    }
  };
}

module.exports = { ApiError, ok, created, noContent, errorResponse, withErrorHandling };
