const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/students.json");

// Helper: read file
const readData = async () => {
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
};

// Helper: write file
const writeData = async (data) => {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

// GET all students
exports.getStudents = async (req, res) => {
  const students = await readData();

  // Search feature
  const { course } = req.query;
  if (course) {
    const filtered = students.filter(
      (s) => s.course.toLowerCase() === course.toLowerCase(),
    );
    return res.status(200).json(filtered);
  }

  res.status(200).json(students);
};

// GET single student
exports.getStudent = async (req, res) => {
  const students = await readData();
  const student = students.find((s) => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
};

// CREATE student
exports.createStudent = async (req, res) => {
  const { name, course } = req.body;

  // Validation
  if (!name || !course) {
    return res.status(400).json({ message: "Name and course required" });
  }

  const students = await readData();

  const newStudent = {
    //If there are already students, take the ID of the last student and add 1.
    // If the list is empty, start with ID 1.
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    createdAt: new Date().toISOString().split("T")[0],
  };

  students.push(newStudent);
  await writeData(students);

  res.status(201).json(newStudent);
};

// UPDATE student
exports.updateStudent = async (req, res) => {
  const students = await readData();
  const index = students.findIndex((s) => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students[index] = { ...students[index], ...req.body };

  await writeData(students);

  res.status(200).json(students[index]);
};

// DELETE student
exports.deleteStudent = async (req, res) => {
  const students = await readData();
  const filtered = students.filter((s) => s.id != req.params.id);

  if (students.length === filtered.length) {
    return res.status(404).json({ message: "Student not found" });
  }

  await writeData(filtered);

  res.status(200).json({ message: "Student deleted" });
};
