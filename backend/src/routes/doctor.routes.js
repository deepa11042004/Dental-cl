const express = require("express");
const controller = require("../controllers/doctor.controller");
const { createDoctorValidator, updateDoctorValidator, updateStatusValidator } = require("../validators/doctor.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("doctors");

/**
 * @swagger
 * /api/doctors/active:
 *   get:
 *     summary: Get all active doctors
 *     tags: [Doctors]
 *     responses:
 *       200:
 *         description: List of active doctors
 */
router.get("/active", controller.listActive);

/**
 * @swagger
 * /api/doctors:
 *   get:
 *     summary: List all doctors
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of doctors
 *   post:
 *     summary: Create a new doctor
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               specialty:
 *                 type: string
 *               profile_image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Doctor created
 */
router.get("/", protect, controller.list);
router.post("/", protect, upload.single("profile_image"), createDoctorValidator, validate, controller.create);

/**
 * @swagger
 * /api/doctors/{id}:
 *   get:
 *     summary: Get doctor by ID
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctor details
 *   put:
 *     summary: Update doctor
 *     tags: [Doctors]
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
 *         description: Doctor updated
 *   delete:
 *     summary: Delete doctor
 *     tags: [Doctors]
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
 *         description: Doctor deleted
 */
router.get("/:id", controller.getById);
router.put("/:id", protect, upload.single("profile_image"), updateDoctorValidator, validate, controller.update);
router.delete("/:id", protect, controller.remove);

/**
 * @swagger
 * /api/doctors/{id}/status:
 *   patch:
 *     summary: Update doctor status
 *     tags: [Doctors]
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
router.patch("/:id/status", protect, updateStatusValidator, validate, controller.updateStatus);

module.exports = router;
