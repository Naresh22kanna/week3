
import express from 'express';
import db from './config/db.js';

const app = express();

app.use(express.json());

app.get('/students', async (req, res) => {
    try {
        const [students] = await db.query(
            'SELECT * FROM students'
        );

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});




app.post('/students', async (req, res) => {
    try {
        const { name, department, age } = req.body;

        const [result] = await db.query(
            'INSERT INTO students (name, department, age) VALUES (?, ?, ?)',
            [name, department, age]
        );

        res.status(201).json({
            message: 'Student created successfully',
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.put('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, department, age } = req.body;

        const [result] = await db.query(
            'UPDATE students SET name = ?, department = ?, age = ? WHERE id = ?',
            [name, department, age, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.delete('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM students WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.listen(1300, () => {
    console.log('Server running on port 1300');
});