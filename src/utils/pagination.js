// utils/pagination.js
const buildPagination = (page = 1, limit = 20) => {
  const p = Math.max(1, parseInt(page, 10));
  const l = Math.max(1, Math.min(200, parseInt(limit, 10)));
  const offset = (p - 1) * l;
  return { limit: l, offset, page: p };
};

const buildPaginationMeta = (totalItems, page, limit) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  return {
    total_items: totalItems,
    total_pages: totalPages,
    current_page: page,
    per_page: limit,
    has_next: page < totalPages,
    has_prev: page > 1,
  };
};

module.exports = { buildPagination, buildPaginationMeta };
