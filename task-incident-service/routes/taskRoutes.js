const express=require('express');
const router=express.Router();

const taskController=require('../controllers/taskController');
const authMiddleware=require('../middleware/authMiddleware');

//create task
router.post("/create", authMiddleware,taskController.createTask);

//get all tasks
router.get("/",authMiddleware,taskController.getAllTasks);

//get single task
router.get("/get/:id",authMiddleware,taskController.getTaskById);

//update task
router.put("/update/:id",authMiddleware,taskController.updateTask);

//delete task
router.delete("/delete/:id",authMiddleware,taskController.deleteTask);

module.exports= router;