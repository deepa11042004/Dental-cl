const { WebsiteSettings } = require("../models");

const webSettingRepository = {
  async findOne() {
    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = await WebsiteSettings.create({});
    }
    return settings;
  },

  update(settings, payload) {
    return settings.update(payload);
  },
};

module.exports = webSettingRepository;
