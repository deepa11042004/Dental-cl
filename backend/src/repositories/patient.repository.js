const { Op } = require("sequelize");
const { Patient } = require("../models");

const patientRepository = {
  findAndCountAll({ limit, offset, search }) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { first_name: { [Op.like]: `%${search}%` } },
        { last_name: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { patient_code: { [Op.like]: `%${search}%` } },
      ];
    }

    return Patient.findAndCountAll({
      where,
      limit,
      offset,
      order: [["created_at", "DESC"]],
    });
  },

  count() {
    return Patient.count();
  },

  findById(id) {
    return Patient.findByPk(id);
  },

  findByPhoneOrEmail(phone, email) {
    const where = [];
    if (phone) where.push({ phone });
    if (email) where.push({ email });
    if (where.length === 0) return null;
    return Patient.findOne({ where: { [Op.or]: where } });
  },

  create(payload) {
    return Patient.create(payload);
  },

  update(patient, payload) {
    return patient.update(payload);
  },

  delete(patient) {
    return patient.destroy();
  },
};

module.exports = patientRepository;
