import express from 'express';

import cors from 'cors';
import connectDb from './Configs/db.js';
import adminRouter from './Routes/AdminRoutes.js';
import dotenv from 'dotenv';
import blogRouter from './Routes/BlogRoutes.js';
import imagekit from "./Configs/Imagekit.js";

dotenv.config();

const app = express();
await connectDb()
// Middlewares
app.use(cors());
app.use(express.json());

// Route
app.get('/', (req, res) => {
  res.send("Server is running 🚀");
});
app.use('/api/admin/',adminRouter)
app.use('/api/blog/',blogRouter)

const PORT = process.env.PORT || 4000;

// Starting the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});

export default app;
