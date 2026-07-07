const webSettingRepository = require("../repositories/webSetting.repository");
const { deleteFile } = require("../middlewares/upload.middleware");

const webSettingService = {
  async get() {
    return await webSettingRepository.findOne();
  },

  async update(payload, logoPath) {
    const settings = await this.get();
    if (logoPath && settings.logo) deleteFile(settings.logo);

    return webSettingRepository.update(settings, {
      ...payload,
      ...(logoPath ? { logo: logoPath } : {}),
    });
  },
};

module.exports = webSettingService;
