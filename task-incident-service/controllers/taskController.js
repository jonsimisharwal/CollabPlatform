const taskService=require("../services/taskService");

//create task
exports.createTask=async(req,res)=>{
    try{
        const taskData={
            ...req.body,
            createdBy:req.user.userId
        }
        const task=await taskService.createTask(taskData);
        res.status(201).json({
            success:true,
            data:task
        })
    }catch(error){
        res.status(500).json({ message: error.message});
    }
};

//get all tasks
exports.getAllTasks=async(req,res)=>{
    try{
        const tasks=await taskService.getAllTasks(req.query);
        res.status(200).json({
            success:true,
            data:tasks
        });
    }catch(error){
        res.status(500).json({message : error.message});
    }

};

//get single task
exports.getTaskById=async(req,res)=>{
    try{
        const task=await taskService.getTaskById(req.param.id);
        if(!task){
            return res.status(404).json({ message : "Task not found"});
        }
        res.status(200).json({
            success:true,
            data:task
        });

    }catch(error){
        res.status(500).json({message : error.message});
    }
};

//update task
exports.updateTask=async(req,res)=>{
    try{
        const task=await taskService.updateTask(req.params.id,req.body);
        if(!task){
            return res.status(404).json({messgae :"Task not found"});

        }
        res.status(200).json({
            success:true,
            data:task
        })
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//delete task
exports.deleteTask=async(req,res)=>{
    try{
        const task=await taskService.deleteTask(req.params.id);

        if(!task){
            return res.status(404).json({message: "Task not found"});
        }

        res.status(200).json({
            success:true,
            message:"Task deleted successfully"
        });
    }catch(error){
        res.status(500).json({ message: error.message});
    }
};


