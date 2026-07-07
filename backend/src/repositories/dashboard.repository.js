const { Doctor, Patient, Treatment, Appointment, Blog, Testimonial, ContactInquiry } = require("../models");

const dashboardRepository = {
  getCounts() {
    return Promise.all([
      Doctor.count(),
      Patient.count(),
      Treatment.count(),
      Appointment.count(),
      Blog.count(),
      Testimonial.count(),
      ContactInquiry.count(),
    ]).then(([doctors, patients, treatments, appointments, blogs, testimonials, contactInquiries]) => ({
      totalDoctors: doctors,
      totalPatients: patients,
      totalTreatments: treatments,
      totalAppointments: appointments,
      totalBlogs: blogs,
      totalTestimonials: testimonials,
      totalContactInquiries: contactInquiries,
    }));
  },

  getRecentAppointments(limit = 5) {
    return Appointment.findAll({
      include: [
        { model: Patient, attributes: ["id", "first_name", "last_name", "phone"] },
        { model: Doctor, attributes: ["id", "name"] },
        { model: Treatment, attributes: ["id", "treatment_name"] },
      ],
      order: [["created_at", "DESC"]],
      limit,
    });
  },

  getRecentPatients(limit = 5) {
    return Patient.findAll({
      order: [["created_at", "DESC"]],
      limit,
    });
  },
};

module.exports = dashboardRepository;
