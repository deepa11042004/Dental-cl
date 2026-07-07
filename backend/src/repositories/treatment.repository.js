const { Op } = require("sequelize");
const { Treatment } = require("../models");

const treatmentRepository = {
  findAndCountAll({ limit, offset, search, status }) {
    const where = {};
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { treatment_name: { [Op.like]: `%${search}%` } },
        { short_description: { [Op.like]: `%${search}%` } },
      ];
    }

    return Treatment.findAndCountAll({ where, limit, offset, order: [["created_at", "DESC"]] });
  },

  findAllActive() {
    return Treatment.findAll({ where: { status: "active" }, order: [["treatment_name", "ASC"]] });
  },

  findById(id) {
    return Treatment.findByPk(id);
  },

  create(payload) {
    return Treatment.create(payload);
  },

  update(treatment, payload) {
    return treatment.update(payload);
  },

  delete(treatment) {
    return treatment.destroy();
  },
};

module.exports = treatmentRepository;
