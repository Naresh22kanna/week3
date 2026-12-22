
import express from 'express';
import prisma from './config/db.js';

const app = express();
const port = 1400;

app.use(express.json());

app.get('/emp', async (req, res) => {
    try {
        const employees = await prisma.emp.findMany();

        res.status(200).json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees",
            error: error.message
        });
    }
});


// Add a new employee
app.post('/emp', async (req, res) => {
    try {
        const { name, domain, age } = req.body;

        const newEmployee = await prisma.emp.create({
            data: {
                name: name,
                domain: domain,
                age: age
            }
        });

        res.status(201).json({
            message: "Employee created successfully",
            employee: newEmployee
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create employee",
            error: error.message
        });
    }
});


app.put('/emp/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        const { name, domain, age } = req.body;

        const updatedEmployee = await prisma.emp.update({
            where: {
                id: id
            },
            data: {
                name: name,
                domain: domain,
                age: age
            }
        });

        res.status(200).json({
            message: "Employee updated successfully",
            employee: updatedEmployee
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update employee",
            error: error.message
        });
    }
});


app.delete('/emp/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        const deletedEmployee = await prisma.emp.delete({
            where: {
                id: id
            }
        });

        res.status(200).json({
            message: "Employee deleted successfully",
            employee: deletedEmployee
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete employee",
            error: error.message
        });
    }
});


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
