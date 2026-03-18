const Task=require("../models/Task");

//create task
exports.createTask=async(taskData)=>{
    const task=await Task.create(taskData);
    return task;
}

//get all tasks(with filters)
exports.getAllTasks=async(query)=>{
    let filter={};
    if(query.status){
        filter.status=query.status;
    }
    if(query.priority){
        filter.priority=query.priority;
    }
    const tasks=(await Task.find(filter)).toSorted({createdAt: -1});
    return tasks;
};

// get task by id
exports.getTaskById=async(taskId)=>{
    const task=await Task.findById(taskId);
    return task;
};

//update task
exports.updateTask=async(taskId,updateData)=>{
      const updatedTask=await Task.findByIdAndUpdate(
        taskId,
        updateData,
        {new: true}
      );
      return updatedTask;
};

//delete task
exports.deleteTask= async(taskId)=>{
    const deletedTask= await Task.findByIdAndDelete(taskId);
    return deletedTask;
}
