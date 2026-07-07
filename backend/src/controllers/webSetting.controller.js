const webSettingService = require("../services/webSetting.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

const get = asyncHandler(async (req, res) => {
  const settings = await webSettingService.get();
  return sendSuccess(res, 200, "Settings fetched successfully", settings);
});

const update = asyncHandler(async (req, res) => {
  const logoPath = toRelativePath("settings", req.file);
  const settings = await webSettingService.update(sanitizeBody(req.body), logoPath);
  return sendSuccess(res, 200, "Settings updated successfully", settings);
});

module.exports = { get, update };
