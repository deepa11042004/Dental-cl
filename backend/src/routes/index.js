const express = require("express");
const authRoutes = require("./auth.routes");
const dashboardRoutes = require("./dashboard.routes");
const doctorRoutes = require("./doctor.routes");
const patientRoutes = require("./patient.routes");
const treatmentRoutes = require("./treatment.routes");
const appointmentRoutes = require("./appointment.routes");
const galleryRoutes = require("./gallery.routes");
const testimonialRoutes = require("./testimonial.routes");
const blogRoutes = require("./blog.routes");
const contactInquiryRoutes = require("./contactInquiry.routes");
const webSettingRoutes = require("./webSetting.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/doctors", doctorRoutes);
router.use("/patients", patientRoutes);
router.use("/treatments", treatmentRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/gallery", galleryRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/blogs", blogRoutes);
router.use("/contact-inquiries", contactInquiryRoutes);
router.use("/settings", webSettingRoutes);

module.exports = router;
