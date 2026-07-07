const appointmentService = require("../services/appointment.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const sanitizeBody = require("../utils/sanitizeBody");

// GET /api/appointments — admin: list with filters (status, doctorId, patientId, date) + pagination.
// Filtering by patientId doubles as "appointment history" for a given patient.
const list = asyncHandler(async (req, res) => {
  const result = await appointmentService.list(req.query);
  return sendSuccess(res, 200, "Appointments fetched successfully", result);
});

// GET /api/appointments/:id — admin: full appointment details.
const getById = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.getById(req.params.id);
  return sendSuccess(res, 200, "Appointment fetched successfully", appointment);
});

// POST /api/appointments/book — public: book an appointment from the website.
const bookPublic = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.bookPublic(sanitizeBody(req.body));
  return sendSuccess(res, 201, "Appointment booked successfully", appointment);
});

// POST /api/appointments — admin: manually create an appointment for an existing patient.
const create = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.create(sanitizeBody(req.body));
  return sendSuccess(res, 201, "Appointment created successfully", appointment);
});

// PUT /api/appointments/:id — admin: edit date/time/doctor/treatment/remarks.
const update = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.update(req.params.id, sanitizeBody(req.body));
  return sendSuccess(res, 200, "Appointment updated successfully", appointment);
});

// PATCH /api/appointments/:id/status — admin: confirm / complete / cancel.
const updateStatus = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.updateStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, "Appointment status updated successfully", appointment);
});

// DELETE /api/appointments/:id — admin.
const remove = asyncHandler(async (req, res) => {
  await appointmentService.delete(req.params.id);
  return sendSuccess(res, 200, "Appointment deleted successfully", {});
});

module.exports = { list, getById, bookPublic, create, update, updateStatus, remove };
