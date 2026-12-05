const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true, trim: true, uppercase: true },
  firstName: { type: String, required: true, trim: true, maxlength: 50 },
  lastName: { type: String, required: true, trim: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: "" },
  department: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 1, max: 8 },
  status: { type: String, enum: ["active", "graduated", "suspended"], default: "active" }
}, { timestamps: true });

studentSchema.index({ firstName: 1, lastName: 1 });
studentSchema.index({ department: 1, status: 1 });

module.exports = mongoose.model("Student", studentSchema);
