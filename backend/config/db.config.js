const mongoose = require("mongoose")
require("dotenv").config()

async function connctionToDB(){
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to database at host: ",connection.connection.host);
    } catch (error) {
        console.error("error: ",error.message);
        process.exit(1)
    }
}

module.exports = {connctionToDB}