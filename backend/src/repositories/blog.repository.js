const { Op } = require("sequelize");
const { Blog, AdminUser } = require("../models");

const blogRepository = {
  findAndCountAll({ limit, offset, search, status }) {
    const where = {};
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [{ title: { [Op.like]: `%${search}%` } }, { short_description: { [Op.like]: `%${search}%` } }];
    }

    return Blog.findAndCountAll({
      where,
      include: [{ model: AdminUser, as: "author", attributes: ["id", "full_name"] }],
      limit,
      offset,
      order: [["created_at", "DESC"]],
      distinct: true,
    });
  },

  findAllPublished() {
    return Blog.findAll({
      where: { status: "published" },
      include: [{ model: AdminUser, as: "author", attributes: ["id", "full_name"] }],
      order: [["publish_date", "DESC"], ["created_at", "DESC"]],
    });
  },

  findById(id) {
    return Blog.findByPk(id, { include: [{ model: AdminUser, as: "author", attributes: ["id", "full_name"] }] });
  },

  findBySlug(slug) {
    return Blog.findOne({
      where: { slug, status: "published" },
      include: [{ model: AdminUser, as: "author", attributes: ["id", "full_name"] }],
    });
  },

  slugExists(slug) {
    return Blog.findOne({ where: { slug } });
  },

  create(payload) {
    return Blog.create(payload);
  },

  update(blog, payload) {
    return blog.update(payload);
  },

  delete(blog) {
    return blog.destroy();
  },
};

module.exports = blogRepository;
