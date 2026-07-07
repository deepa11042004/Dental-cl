const patientRepository = require("../repositories/patient.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");

// Generates a short, human-readable, unique-enough patient code (e.g. PT-LX3F9K2A).
function generatePatientCode() {
  return `PT-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

const patientService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await patientRepository.findAndCountAll({ limit, offset, search: query.search });
    return buildPaginationResult(result, page, limit);
  },

  async getById(id) {
    const patient = await patientRepository.findById(id);
    if (!patient) throw new AppError("Patient not found", 404);
    return patient;
  },

  async create(payload, adminId) {
    return patientRepository.create({
      ...payload,
      patient_code: generatePatientCode(),
      admin_id: adminId,
    });
  },

  // Used by the public appointment booking flow: reuse an existing patient record
  // matched by phone/email, or create a new one from the booking form's contact details.
  async findOrCreateFromBooking({ name, phone, email }) {
    const existing = await patientRepository.findByPhoneOrEmail(phone, email);
    if (existing) return existing;

    const [first_name, ...rest] = name.trim().split(" ");
    return patientRepository.create({
      patient_code: generatePatientCode(),
      first_name,
      last_name: rest.join(" ") || "-",
      phone,
      email: email || null,
    });
  },

  async update(id, payload) {
    const patient = await this.getById(id);
    return patientRepository.update(patient, payload);
  },

  async delete(id) {
    const patient = await this.getById(id);
    await patientRepository.delete(patient);
  },
};

module.exports = patientService;
