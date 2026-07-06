// Helpers para extrair parametros de paginacao/query de forma consistente.
function getPagination(searchParams) {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, parseInt(searchParams.get("limit") || "10", 10) || 10)
  );
  return { page, limit };
}

function getBoolean(searchParams, key) {
  const value = searchParams.get(key);
  if (value === null) return undefined;
  return value === "true" || value === "1";
}

function getInt(searchParams, key) {
  const value = searchParams.get(key);
  if (value === null || value === "") return undefined;
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? undefined : parsed;
}

module.exports = { getPagination, getBoolean, getInt };
