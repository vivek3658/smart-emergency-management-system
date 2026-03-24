// connect db with mongoose
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const uri = process.env.MONGODB_URI;

const connectDB = async () => {
    try {
        console.log('MongoDB URI:', uri);
        await mongoose.connect(uri);
        
        console.log('MongoDB connected');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};
module.exports = connectDB;