const express = require("express");
const {
  getStudents, getStudent, createStudent, updateStudent, deleteStudent
} = require("../controllers/studentController");
const { protect, authorize } = require("../middleware/auth");
const validate = require("../utils/validate");
const { createStudentSchema, updateStudentSchema } = require("../validators/schemas");

const router = express.Router();

router.use(protect);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.post("/", authorize("admin", "staff"), validate(createStudentSchema), createStudent);
router.patch("/:id", authorize("admin", "staff"), validate(updateStudentSchema), updateStudent);
router.delete("/:id", authorize("admin"), deleteStudent);

module.exports = router;
