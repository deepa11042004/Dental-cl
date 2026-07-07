const doctorService = require("../services/doctor.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

// GET /api/doctors — admin: paginated + searchable list of all doctors.
const list = asyncHandler(async (req, res) => {
  const result = await doctorService.list(req.query);
  return sendSuccess(res, 200, "Doctors fetched successfully", result);
});

// GET /api/doctors/active — public: active doctors only (site display + booking form).
const listActive = asyncHandler(async (req, res) => {
  const doctors = await doctorService.listActive();
  return sendSuccess(res, 200, "Active doctors fetched successfully", doctors);
});

// GET /api/doctors/:id
const getById = asyncHandler(async (req, res) => {
  const doctor = await doctorService.getById(req.params.id);
  return sendSuccess(res, 200, "Doctor fetched successfully", doctor);
});

// POST /api/doctors — admin only, multipart with optional profile_image.
const create = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("doctors", req.file);
  const doctor = await doctorService.create(sanitizeBody(req.body), imagePath, req.admin.id);
  return sendSuccess(res, 201, "Doctor created successfully", doctor);
});

// PUT /api/doctors/:id — admin only, multipart with optional replacement profile_image.
const update = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("doctors", req.file);
  const doctor = await doctorService.update(req.params.id, sanitizeBody(req.body), imagePath);
  return sendSuccess(res, 200, "Doctor updated successfully", doctor);
});

// PATCH /api/doctors/:id/status — admin only.
const updateStatus = asyncHandler(async (req, res) => {
  const doctor = await doctorService.updateStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, "Doctor status updated successfully", doctor);
});

// DELETE /api/doctors/:id — admin only.
const remove = asyncHandler(async (req, res) => {
  await doctorService.delete(req.params.id);
  return sendSuccess(res, 200, "Doctor deleted successfully", {});
});

module.exports = { list, listActive, getById, create, update, updateStatus, remove };
