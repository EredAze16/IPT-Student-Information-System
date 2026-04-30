const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer');
const mongoose = require('mongoose');
 
// Import Models
const User = require("./model/user.model");
const Student = require("./model/student.model");
 
const app = express();
const PORT = 1337;
 
// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
 
// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/SISdb')
    .then(() => console.log("✅ Connected to MongoDB Compass (SISdb)"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));
 
// Multer Storage for Student Photos
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });
 
// ================= USER ROUTES (MONGODB) =================
 
// GET all users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// ADD user
app.post("/add-user", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = new User({ name, email, password });
        await newUser.save();
        res.status(201).json({ message: "User saved to MongoDB!", user: newUser });
    } catch (err) {
        res.status(500).json({ error: "Failed to add user" });
    }
});
 
// UPDATE user
app.put("/update-user/:id", async (req, res) => {
    try {
        const { name, email } = req.body;
        await User.findByIdAndUpdate(req.params.id, { name, email });
        res.json({ message: "User updated in MongoDB!" });
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
});
 
// DELETE user
app.delete("/delete-user/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted from MongoDB!" });
    } catch (err) {
        res.status(500).json({ error: "Delete failed" });
    }
});
 
// ================= STUDENT ROUTES (MONGODB) =================
 
// GET all students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// ADD student with Photo
app.post("/add-student", upload.single('photo'), async (req, res) => {
    try {
        const { id, firstName, middleName, lastName, course, year } = req.body;
        const newStudent = new Student({
            id, firstName, middleName, lastName, course, year,
            photo: req.file ? req.file.filename : null
        });
        await newStudent.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(500).json({ error: "Failed to save student" });
    }
});
 
// DELETE student
app.delete("/delete-student/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student removed from MongoDB" });
    } catch (err) {
        res.status(500).json({ error: "Delete failed" });
    }
});
 
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));