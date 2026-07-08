const express = require("express");
const controller = require("../controllers/appointment.controller");
const {
  bookPublicValidator,
  createAdminValidator,
  updateValidator,
  updateStatusValidator,
} = require("../validators/appointment.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

/**
 * @swagger
 * /api/appointments/book:
 *   post:
 *     summary: Book appointment (public)
 *     tags: [Appointments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patient_name:
 *                 type: string
 *               patient_email:
 *                 type: string
 *               appointment_date:
 *                 type: string
 *                 format: date-time
 *               treatment_id:
 *                 type: string
 *     responses:
 *       201:
 *         description: Appointment booked
 */
router.post("/book", bookPublicValidator, validate, controller.bookPublic);

router.use(protect);

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: List all appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of appointments
 *   post:
 *     summary: Create appointment (admin)
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Appointment created
 */
router.get("/", controller.list);
router.post("/", createAdminValidator, validate, controller.create);

/**
 * @swagger
 * /api/appointments/{id}:
 *   get:
 *     summary: Get appointment by ID
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointment details
 *   put:
 *     summary: Update appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointment updated
 *   delete:
 *     summary: Delete appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Appointment deleted
 */
router.get("/:id", controller.getById);
router.put("/:id", updateValidator, validate, controller.update);
router.delete("/:id", controller.remove);

/**
 * @swagger
 * /api/appointments/{id}/status:
 *   patch:
 *     summary: Update appointment status
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:id/status", updateStatusValidator, validate, controller.updateStatus);

module.exports = router;
