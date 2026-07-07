const { AdminUser } = require("../models");

// Thin data-access layer — services never talk to Sequelize models directly.
const adminUserRepository = {
  findByEmail(email) {
    return AdminUser.findOne({ where: { email } });
  },

  findById(id) {
    return AdminUser.findByPk(id);
  },

  async updateLastLogin(id) {
    await AdminUser.update({ last_login: new Date().toISOString() }, { where: { id } });
  },
};

module.exports = adminUserRepository;
