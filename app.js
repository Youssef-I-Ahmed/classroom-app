require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

async function dbConnect() {
  try {
    await mongoose.connect(process.env.URL);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection error:", err);
  }
}
dbConnect();
const Student = require("./models/Student");
const Classroom = require("./models/Classroom");

// creat Port
const port = process.env.PORT || 3000;
// POST
app.post("/student", async (req, res) => {
  try {
    const {name, email} = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Error: Missed Data. All fields are required" });
    }
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Error: Email already exists" });
    }

    const student = await Student.create({ name, email });
    console.log("Received user data:", student);

    res.status(201).json({
      message: "Student created successfully",
      data: student,
    });
  } catch (err) {
    console.log(err);
  }
});
app.post("/classroom", async (req, res) => {
  try {
    const {name} = req.body;
    if (!name) {
      return res.status(400).json({ message: "Error: Missed Data. All fields are required" });
    }
    const classroom = await Classroom.create({ name });
    console.log("Received user data:", classroom);

    res.status(201).json({
      message: "Classroom created successfully",
      data: classroom,
    });
  } catch (err) {
    console.log(err);
  }
});

// GET
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json({ success: true, count: students.length, data: students});
});

app.get("/classrooms", async (req, res) => {
  const classrooms = await Classroom.find().populate("students", "name");
  res.json({ success: true, count: classrooms.length, data: classrooms});
});

// delete
app.delete("/student/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error(err);
  }
});

// Run the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});