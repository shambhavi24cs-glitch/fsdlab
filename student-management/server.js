require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./models/Student');

// Create Express application
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
// Connect to MongoDB Atlas and start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB Atlas');

        app.listen(PORT, () => {
            console.log(`Express API listening on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err.message);
    });


// ===============================
// CREATE - Add a new student
// ===============================
app.post('/api/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json(student);
    }
    catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// READ all
app.get('/api/students', async (req, res) => {

    const students = await Student.find().sort('usn');

    res.json(students);

});

// READ one
app.get('/api/students/:id', async (req, res) => {

    const s = await Student.findById(req.params.id);

    s ? res.json(s) : res.status(404).json({ error: 'Not found' });

});

// ===============================
// UPDATE - Update student details
// ===============================
app.put('/api/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (student) {
            res.json(student);
        }
        else {
            res.status(404).json({
                error: 'Not found'
            });
        }
    }
    catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// ===============================
// DELETE - Delete a student
// ===============================
app.delete('/api/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (student) {
            res.json({
                message: 'Deleted'
            });
        }
        else {
            res.status(404).json({
                error: 'Not found'
            });
        }
    }
    catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// Start Express server
app.listen(PORT, () => {
    console.log(`Express API listening on port ${PORT}`);
});
