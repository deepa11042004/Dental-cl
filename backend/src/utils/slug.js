const slugify = require("slugify");

function toSlug(text) {
  return slugify(text, { lower: true, strict: true, trim: true });
}

module.exports = { toSlug };
