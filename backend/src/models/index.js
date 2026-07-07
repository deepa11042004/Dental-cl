const sequelize = require("../config/database");

const AdminUser = require("./AdminUser");
const Doctor = require("./Doctor");
const Treatment = require("./Treatment");
const Gallery = require("./Gallery");
const Testimonial = require("./Testimonial");
const Blog = require("./Blog");
const Patient = require("./Patient");
const Appointment = require("./Appointment");
const ContactInquiry = require("./ContactInquiry");
const WebsiteSettings = require("./WebsiteSettings");

// --- Associations, one per ALTER TABLE ... FOREIGN KEY in the schema ---

AdminUser.hasMany(Doctor, { foreignKey: "admin_id" });
Doctor.belongsTo(AdminUser, { foreignKey: "admin_id" });

AdminUser.hasMany(Treatment, { foreignKey: "admin_id" });
Treatment.belongsTo(AdminUser, { foreignKey: "admin_id" });

Treatment.hasMany(Gallery, { foreignKey: "treatment_id" });
Gallery.belongsTo(Treatment, { foreignKey: "treatment_id" });

AdminUser.hasMany(Gallery, { foreignKey: "admin_id" });
Gallery.belongsTo(AdminUser, { foreignKey: "admin_id" });

AdminUser.hasMany(Testimonial, { foreignKey: "admin_id" });
Testimonial.belongsTo(AdminUser, { foreignKey: "admin_id" });

Patient.hasMany(Testimonial, { foreignKey: "patient_id" });
Testimonial.belongsTo(Patient, { foreignKey: "patient_id" });

AdminUser.hasMany(Blog, { foreignKey: "author_id" });
Blog.belongsTo(AdminUser, { foreignKey: "author_id", as: "author" });

AdminUser.hasMany(Patient, { foreignKey: "admin_id" });
Patient.belongsTo(AdminUser, { foreignKey: "admin_id" });

Patient.hasMany(Appointment, { foreignKey: "patient_id" });
Appointment.belongsTo(Patient, { foreignKey: "patient_id" });

Doctor.hasMany(Appointment, { foreignKey: "doctor_id" });
Appointment.belongsTo(Doctor, { foreignKey: "doctor_id" });

Treatment.hasMany(Appointment, { foreignKey: "treatment_id" });
Appointment.belongsTo(Treatment, { foreignKey: "treatment_id" });

AdminUser.hasMany(ContactInquiry, { foreignKey: "admin_id" });
ContactInquiry.belongsTo(AdminUser, { foreignKey: "admin_id" });

AdminUser.hasMany(WebsiteSettings, { foreignKey: "updated_by_admin_id" });
WebsiteSettings.belongsTo(AdminUser, { foreignKey: "updated_by_admin_id" });

module.exports = {
  sequelize,
  AdminUser,
  Doctor,
  Treatment,
  Gallery,
  Testimonial,
  Blog,
  Patient,
  Appointment,
  ContactInquiry,
  WebsiteSettings,
};
