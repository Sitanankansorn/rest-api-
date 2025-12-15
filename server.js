const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let student = [
    { id: 1, name: 'DEAW', gpa: 3.5 },
    { id: 2, name: 'ARM', gpa: 3.8 },
    { id: 3, name: 'TAR', gpa: 3.2 },
    { id: 4, name: 'TAWAN', gpa: 3.9 },
    { id: 5, name: 'PARN', gpa: 4 }
];

app.get('/', (req, res) => {
    res.send('Welcome to the Student API');
});

app.get('/api/student', (req, res) => {
    res.json(student);
});

app.get('/api/student/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentItem = student.find(item => item.id === studentId);
    if (studentItem) {
        res.json(studentItem);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.post('/api/student', (req, res) => {
    const newStudent = req.body;
    newStudent.id = student.length ? student[student.length - 1].id + 1 : 1;
    student.push(newStudent);
    res.status(201).json(newStudent);
});
app.put('/api/student/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = student.findIndex(item => item.id === studentId);
    if (studentIndex !== -1) {
        student[studentIndex] = { id: studentId, ...req.body };
        res.json(student[studentIndex]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});
app.delete('/api/student/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = student.findIndex(item => item.id === studentId);
    if (studentIndex !== -1) {
        student.splice(studentIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}/`);
});