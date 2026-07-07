// Shared helper turning ?page=&limit= query params into Sequelize limit/offset,
// and the raw findAndCountAll result into a consistent pagination payload.

function getPagination(query) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

function buildPaginationResult({ count, rows }, page, limit) {
  return {
    items: rows,
    pagination: {
      totalItems: count,
      totalPages: Math.ceil(count / limit) || 1,
      currentPage: page,
      pageSize: limit,
    },
  };
}

module.exports = { getPagination, buildPaginationResult };
