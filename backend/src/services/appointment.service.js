const appointmentRepository = require("../repositories/appointment.repository");
const patientService = require("./patient.service");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");

const appointmentService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await appointmentRepository.findAndCountAll({
      limit,
      offset,
      status: query.status,
      doctorId: query.doctorId,
      patientId: query.patientId,
      date: query.date,
    });
    return buildPaginationResult(result, page, limit);
  },

  async getById(id) {
    const appointment = await appointmentRepository.findById(id);
    if (!appointment) throw new AppError("Appointment not found", 404);
    return appointment;
  },

  // Public booking flow: find-or-create the patient from their contact details, then
  // book the appointment against the doctor + treatment they selected.
  async bookPublic({ name, phone, email, doctor_id, treatment_id, appointment_date, appointment_time, message }) {
    const patient = await patientService.findOrCreateFromBooking({ name, phone, email });

    const appointment = await appointmentRepository.create({
      patient_id: patient.id,
      doctor_id,
      treatment_id,
      appointment_date,
      appointment_time,
      remarks: message || null,
      status: "pending",
    });

    return this.getById(appointment.id);
  },

  // Admin manually booking an appointment for an existing patient.
  async create(payload) {
    const appointment = await appointmentRepository.create({
      ...payload,
      status: payload.status || "pending",
    });
    return this.getById(appointment.id);
  },

  async update(id, payload) {
    const appointment = await this.getById(id);
    await appointmentRepository.update(appointment, payload);
    return this.getById(id);
  },

  async updateStatus(id, status) {
    const appointment = await this.getById(id);
    await appointmentRepository.update(appointment, { status });
    return this.getById(id);
  },

  async delete(id) {
    const appointment = await this.getById(id);
    await appointmentRepository.delete(appointment);
  },
};

module.exports = appointmentService;
