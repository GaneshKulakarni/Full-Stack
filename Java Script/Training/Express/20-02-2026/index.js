const express = require("express");

const app = express();
app.use(express.json());

// sample data
let students = [
    { id: 1, name: "Aleykya", course: "JavaScript" },
    { id: 2, name: "Avinash", course: "Java" },
    { id: 3, name: "Akshaya", course: "cpp" },
    { id: 4, name: "Aaradhya", course: "Redis" },
    { id: 5, name: "Anusha", course: "Full-Stack" },
];

// Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// Get single student (Route Parameter)
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// Get filter by course (Query Parameter)
app.get('/search', (req, res) => {
    const course = req.query.course;

    if (!course) {
        return res.status(400).json({ message: "Please provide course query" });
    }

    const filteredStudents = students.filter(s =>
        s.course.toLowerCase().includes(course.toLowerCase())
    );

    res.json(filteredStudents);
});

// POST -- Add new student
app.post('/students', (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ message: "Name and course are required" });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

app.listen(3000, () => console.log("Server is running on port 3000"));