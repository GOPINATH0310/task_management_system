const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');

const Task = sequelize.define('Task',
    {
        id:{
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title:{
            type: DataTypes.STRING,
            allowNull: false
        },
        description:{
            type: DataTypes.TEXT,
        },
        status:{
            type: DataTypes.ENUM('OPEN','COMPLETE','CLOSE'),
            defaultValue: 'OPEN'
        },
        userId:{
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }
);

module.exports = Task;