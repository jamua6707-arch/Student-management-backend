const { z } = require("zod");

const email = z.string().trim().email().max(120);
const password = z.string().min(8).max(72);

const loginSchema = z.object({
  email,
  password
});

const createStudentSchema = z.object({
  studentId: z.string().trim().min(2).max(30),
  firstName: z.string().trim().min(2).max(50),
  lastName: z.string().trim().min(2).max(50),
  email,
  phone: z.string().trim().max(25).optional().default(""),
  department: z.string().trim().min(2).max(80),
  year: z.coerce.number().int().min(1).max(8),
  status: z.enum(["active", "graduated", "suspended"]).optional()
});

const updateStudentSchema = createStudentSchema.partial();

module.exports = { loginSchema, createStudentSchema, updateStudentSchema };
