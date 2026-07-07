const treatmentService = require("../services/treatment.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

const list = asyncHandler(async (req, res) => {
  const result = await treatmentService.list(req.query);
  return sendSuccess(res, 200, "Treatments fetched successfully", result);
});

const listActive = asyncHandler(async (req, res) => {
  const treatments = await treatmentService.listActive();
  return sendSuccess(res, 200, "Active treatments fetched successfully", treatments);
});

const getById = asyncHandler(async (req, res) => {
  const treatment = await treatmentService.getById(req.params.id);
  return sendSuccess(res, 200, "Treatment fetched successfully", treatment);
});

const create = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("treatments", req.file);
  const treatment = await treatmentService.create(sanitizeBody(req.body), imagePath, req.admin.id);
  return sendSuccess(res, 201, "Treatment created successfully", treatment);
});

const update = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("treatments", req.file);
  const treatment = await treatmentService.update(req.params.id, sanitizeBody(req.body), imagePath);
  return sendSuccess(res, 200, "Treatment updated successfully", treatment);
});

const updateStatus = asyncHandler(async (req, res) => {
  const treatment = await treatmentService.updateStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, "Treatment status updated successfully", treatment);
});

const remove = asyncHandler(async (req, res) => {
  await treatmentService.delete(req.params.id);
  return sendSuccess(res, 200, "Treatment deleted successfully", {});
});

module.exports = { list, listActive, getById, create, update, updateStatus, remove };
