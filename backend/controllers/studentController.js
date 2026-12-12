import mongoose from "mongoose";
import Student from "../models/Student.js";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const notFound = (res) =>
  res.status(404).json({ success: false, message: "Student not found" });

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/students?search=term
export const getStudents = async (req, res, next) => {
  try {
    const { search } = req.query;
    let filter = {};
    if (search && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), "i");
      filter = { $or: [{ name: rx }, { email: rx }, { course: rx }] };
    }
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/:id
export const getStudent = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const student = await Student.findById(req.params.id);
    if (!student) return notFound(res);
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

// POST /api/students
export const createStudent = async (req, res, next) => {
  try {
    const { name, email, course } = req.body;
    const student = await Student.create({ name, email, course });
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

// PUT /api/students/:id
export const updateStudent = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const { name, email, course } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, course },
      { new: true, runValidators: true }
    );
    if (!student) return notFound(res);
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/students/:id
export const deleteStudent = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return notFound(res);
    res.json({ success: true, data: {}, message: "Student deleted" });
  } catch (err) {
    next(err);
  }
};
