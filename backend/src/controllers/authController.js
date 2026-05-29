const bcrypt  = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const login = async (req,res) => {
    try{
        const {email,password} = req.body;
    
        const user = await User.findOne({
            where: {email}
        });

        if(!user){
            return res.status(404).json({
            message: "User not found"
            });
        }

        const isPassValid = await bcrypt.compare(password,user.password);
        if(!isPassValid){
            return res.status(401).json({
            message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id = user.id,
                role = user.role
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: '1h'
            },
        );

        return res.status(200).json({
            message: 'Login Successful',
            token
        });
    }
    catch(error){
        return res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {login};