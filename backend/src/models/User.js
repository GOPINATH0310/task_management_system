const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

//sequelize.define() is used to create a model(db table)
const User = sequelize.define('User',
    {
        id:{
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name:{
            type: DataTypes.STRING,
            allowNull: true
        },

        email:{
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        password:{
            type: DataTypes.STRING,
            allowNull: false
        },
        
        //ENUM is a datatype, that allows only predefined values, it restricts other values
        role:{
            type: DataTypes.ENUM('ADMIN','USER'),
            defaultValue: 'USER'
        }

    }
);

module.exports = User;
