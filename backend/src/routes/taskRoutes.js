const express = require('express');
const router = express.Router();

const {createTask, getMyTasks} = require('../controllers/taskController');
const authenticate = require('../middlewares/authMiddleware');

router.post('/createtask',authenticate,createTask);
router.get('/mytasks',authenticate,getMyTasks);
module.exports=router;