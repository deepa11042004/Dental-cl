const blogRepository = require("../repositories/blog.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");
const { deleteFile } = require("../middlewares/upload.middleware");
const { toSlug } = require("../utils/slug");

// Ensures the generated slug is unique, appending -2, -3, ... on collision.
async function generateUniqueSlug(title, excludeId = null) {
  const base = toSlug(title);
  let slug = base;
  let counter = 2;

  while (true) {
    const existing = await blogRepository.slugExists(slug);
    if (!existing || existing.id === excludeId) return slug;
    slug = `${base}-${counter}`;
    counter += 1;
  }
}

const blogService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await blogRepository.findAndCountAll({ limit, offset, search: query.search, status: query.status });
    return buildPaginationResult(result, page, limit);
  },

  async listPublished() {
    return blogRepository.findAllPublished();
  },

  async getById(id) {
    const blog = await blogRepository.findById(id);
    if (!blog) throw new AppError("Blog not found", 404);
    return blog;
  },

  async getBySlug(slug) {
    const blog = await blogRepository.findBySlug(slug);
    if (!blog) throw new AppError("Blog not found", 404);
    return blog;
  },

  async create(payload, imagePath, adminId) {
    const slug = await generateUniqueSlug(payload.title);
    return blogRepository.create({
      ...payload,
      slug,
      featured_image: imagePath,
      author_id: adminId,
      status: payload.status || "draft",
    });
  },

  async update(id, payload, imagePath) {
    const blog = await this.getById(id);

    let slug = blog.slug;
    if (payload.title && payload.title !== blog.title) {
      slug = await generateUniqueSlug(payload.title, blog.id);
    }

    if (imagePath && blog.featured_image) deleteFile(blog.featured_image);

    return blogRepository.update(blog, {
      ...payload,
      slug,
      ...(imagePath ? { featured_image: imagePath } : {}),
    });
  },

  async updateStatus(id, status) {
    const blog = await this.getById(id);
    return blogRepository.update(blog, { status });
  },

  async delete(id) {
    const blog = await this.getById(id);
    if (blog.featured_image) deleteFile(blog.featured_image);
    await blogRepository.delete(blog);
  },
};

module.exports = blogService;
