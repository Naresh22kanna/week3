import express from 'express';

const app = express()
const port=1400;
app.use(express.json())

app.listen(port,(req,res)=>{
    console.log("The port num is 1400")
})

const emp = [
    { id: 1, name: "Naresh", domain: "Frontend", age: 22 },
    { id: 2, name: "Viswa", domain: "Backend", age: 23 },
    { id: 3, name: "Gokul", domain: "TL", age: 25 },
    { id: 4, name: "Sundar", domain: "Senior Backend", age: 22 },
    { id: 5, name: "Fazil", domain: "Trainee", age: 21 }
];

const getuserindexbyid = (req,res,next)=>{
            const id = parseInt(req.params.id)
        if(isNaN(id)){
                return res.status(400).send("Id not found please enter valid id")
        }
        const userindex= emp.findIndex((x)=>x.id===id);
        if(userindex === -1){ 
          return  res.status(404).send({Msg: 'User id not found'})
        }
        req.userindex = userindex;
        next();
}

app.get('/emp',(req,res)=>{
    const {filter,value} = req.query;
    let result;
    if (!filter || !value){
        result=emp;
        
    }else{

      result= emp.filter((x)=>String(x[filter]).toLowerCase().includes
    (value.toLowerCase()));
    }

if ((result).length === 0) {
   return res.status(404).send("No records found");
}
res.status(200).json(result);
});

app.get('/emp/:id',(req,res)=>{
    
    const { id } = req.params;

    const result = emp.find((x) => x.id === Number(id));

    if (!result) {
        return res.status(404).send("Employee not found");
    }

    res.status(200).json(result);
})

app.post('/emp',(req,res)=>{
    console.log(req.body);
    const{name,domain,age} = req.body
    const newuser = {id:emp[emp.length-1].id+1,name,domain,age};
    emp.push(newuser);
    return  res.status(201).send(newuser)
})
app.put(['/emp/:id'],getuserindexbyid,(req,res)=>{
      
    const{body} = req;
    emp[req.userindex] = {
        ...body,
        id: emp[req.userindex].id
    };
    return res.status(200).send({msg:"user Updated" , data: emp[req.userindex] });  
});