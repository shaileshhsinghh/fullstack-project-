const mongoose = require('mongoose');

const dbConnect = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);

        console.log(`Db connection succesfull on ${mongoose.connection.host}`);
    }catch(err){
        console.error("db Connection error");
        process.exit(1);
    }
}

module.exports = dbConnect;