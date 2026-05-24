const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/taskdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const TaskSchema = new mongoose.Schema({
  title: String
});

const Task=mongoose.model("Task",TaskSchema);

app.get("/tasks",async(req,res)=>{
  const tasks=await Task.find();
  res.json(tasks);
})

app.post("/tasks",async(req,res)=>{
  const task = new Task({
    title: req.body.title
  });
  await task.save();
  res.json(task);
});

app.listen(5000,()=>{
  console.log("Server running on port 5000");
})