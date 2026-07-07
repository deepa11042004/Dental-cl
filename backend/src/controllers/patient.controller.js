const patientService = require("../services/patient.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const sanitizeBody = require("../utils/sanitizeBody");

// GET /api/patients — admin: paginated + searchable list.
const list = asyncHandler(async (req, res) => {
  const result = await patientService.list(req.query);
  return sendSuccess(res, 200, "Patients fetched successfully", result);
});

// GET /api/patients/:id — full profile including medical history.
const getById = asyncHandler(async (req, res) => {
  const patient = await patientService.getById(req.params.id);
  return sendSuccess(res, 200, "Patient fetched successfully", patient);
});

// POST /api/patients
const create = asyncHandler(async (req, res) => {
  const patient = await patientService.create(sanitizeBody(req.body), req.admin.id);
  return sendSuccess(res, 201, "Patient created successfully", patient);
});

// PUT /api/patients/:id
const update = asyncHandler(async (req, res) => {
  const patient = await patientService.update(req.params.id, sanitizeBody(req.body));
  return sendSuccess(res, 200, "Patient updated successfully", patient);
});

// DELETE /api/patients/:id
const remove = asyncHandler(async (req, res) => {
  await patientService.delete(req.params.id);
  return sendSuccess(res, 200, "Patient deleted successfully", {});
});

module.exports = { list, getById, create, update, remove };
