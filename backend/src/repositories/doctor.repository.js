const { Op } = require("sequelize");
const { Doctor } = require("../models");

const doctorRepository = {
  findAndCountAll({ limit, offset, search, status }) {
    const where = {};
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { specialization: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    return Doctor.findAndCountAll({
      where,
      limit,
      offset,
      order: [["created_at", "DESC"]],
    });
  },

  findAllActive() {
    return Doctor.findAll({ where: { status: "active" }, order: [["name", "ASC"]] });
  },

  findById(id) {
    return Doctor.findByPk(id);
  },

  create(payload) {
    return Doctor.create(payload);
  },

  async update(doctor, payload) {
    return doctor.update(payload);
  },

  async delete(doctor) {
    return doctor.destroy();
  },
};

module.exports = doctorRepository;
