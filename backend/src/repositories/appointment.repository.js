const { Op } = require("sequelize");
const { Appointment, Patient, Doctor, Treatment } = require("../models");

const includeAll = [
  { model: Patient, attributes: ["id", "first_name", "last_name", "phone", "email", "patient_code"] },
  { model: Doctor, attributes: ["id", "name", "specialization"] },
  { model: Treatment, attributes: ["id", "treatment_name"] },
];

const appointmentRepository = {
  findAndCountAll({ limit, offset, status, doctorId, patientId, date }) {
    const where = {};
    if (status) where.status = status;
    if (doctorId) where.doctor_id = doctorId;
    if (patientId) where.patient_id = patientId;
    if (date) where.appointment_date = date;

    return Appointment.findAndCountAll({
      where,
      include: includeAll,
      limit,
      offset,
      order: [
        ["appointment_date", "DESC"],
        ["appointment_time", "DESC"],
      ],
      distinct: true,
    });
  },

  findById(id) {
    return Appointment.findByPk(id, { include: includeAll });
  },

  create(payload) {
    return Appointment.create(payload);
  },

  update(appointment, payload) {
    return appointment.update(payload);
  },

  delete(appointment) {
    return appointment.destroy();
  },
};

module.exports = appointmentRepository;
