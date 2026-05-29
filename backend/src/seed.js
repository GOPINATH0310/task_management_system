const bcrypt = require('bcrypt');
const sequelize = require('./config/database');
const User = require('./models/User');

const seedUsers = async () =>{
    try{
        await sequelize.sync();

        const hashedPassword = await bcrypt.hash('123456',10);

        await User.create({
            name:"Gopi",
                email:"gopi123@gmail.com",
                password:hashedPassword,
                role: 'ADMIN'
        });

        await User.create({
            name:"jeba",
                email:"jeba123@gmail.com",
                password:hashedPassword,
                role: 'USER'
        })

        console.log("Users created successfully");

        process.exit();
    }
    catch(error){
        console.log(error);
    }
};

seedUsers();