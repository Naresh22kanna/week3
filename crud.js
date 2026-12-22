import express from 'express';
import db from './config/db.js';
const app = express()

app.use(express.json())

app.get('/emp',async(req,res)=>{
    try{
        const [employee]= await db.query(
            'SELECT * from employee'
        );
        res.status(200).json(employee);
    }catch(error){
            res.status(500).json({
                message: error.message
            });
    }
});

app.post('/emp',async(req,res)=>{
    try{
        const {name,department,age} = req.body;

        const [result]=await db.query(
            'INSERT INTO employee (name, department, age) VALUES(?,?,?)',
            [name,department,age]
        );

        res.status(201).json({
            message: ' Employee details Created',
            id:result.insertId
        });
    }catch  (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.put('/emp/:id',async(req,res)=>{
    
    try{
    const{id} = req.params
    const{name,department,age}=req.body;

    const [result] = await db.query(
        'UPDATE employee SET name=?,department=?,age=? WHERE id=?',
        [name,department,age,id]
    );

    if(result.affectedRows===0){
        return res.status(404).json({
            message:'Employee not Found'
        });
    }

        res.status(200).json({
        message: 'Employees updated successfully'
        });
    } 
catch  (error){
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




app.listen(1000, () => {
    console.log('Server running on port 1000');
});