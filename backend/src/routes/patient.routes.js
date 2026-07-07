const express = require("express");
const controller = require("../controllers/patient.controller");
const { createPatientValidator, updatePatientValidator } = require("../validators/patient.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(protect); // every patient route is admin-only (CRM data, not public)

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", createPatientValidator, validate, controller.create);
router.put("/:id", updatePatientValidator, validate, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
