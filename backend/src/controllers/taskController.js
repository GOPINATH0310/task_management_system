const Task = require('../models/Task');

const createTask = async (req,res) =>{
    try{
        const {title,description} = req.body;

        const task = await Task.create({
            title,
            description,
            userId: req.user.id
        });

        res.status(201).json(task);
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }    
};


const getMyTasks = async (req,res) =>{
    try{
        const tasks = await Task.findAll({
            where:{
                userId : req.user.id
            }
        });

        res.status(200).json(tasks);
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports={createTask,getMyTasks};