import mongoose from 'mongoose';

const connectDb = async () => {
  try {
    mongoose.connection.on('connected', () => {
    console.log(" Mongoose connection established");
    });

    mongoose.connection.on('error', (err) => {
    console.error(" Mongoose connection error:", err);
    });

    // Connect to MongoDB (using IPv4 for Windows stability)
    await mongoose.connect('mongodb://127.0.0.1:27017/QuickBlog');
    console.log("Database Connected Successfully");
} catch (error) {
    console.error(" Database Connection Failed:", error.message);
  }
};

export default connectDb;
