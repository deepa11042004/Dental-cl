const { Op } = require("sequelize");
const { ContactInquiry } = require("../models");

const contactInquiryRepository = {
  findAndCountAll({ limit, offset, search, status }) {
    const where = {};
    if (status) where.inquiry_status = status;
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { subject: { [Op.like]: `%${search}%` } },
      ];
    }

    return ContactInquiry.findAndCountAll({ where, limit, offset, order: [["created_at", "DESC"]] });
  },

  findById(id) {
    return ContactInquiry.findByPk(id);
  },

  create(payload) {
    return ContactInquiry.create(payload);
  },

  update(inquiry, payload) {
    return inquiry.update(payload);
  },

  delete(inquiry) {
    return inquiry.destroy();
  },
};

module.exports = contactInquiryRepository;
