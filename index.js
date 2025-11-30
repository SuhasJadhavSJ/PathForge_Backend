import express from 'express'
import dotenv from 'dotenv'
import ConnectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js'
import roadmapRoutes from './src/routes/roadmapRoutes.js'
import { errorHandler } from './src/middleware/errorHandler.js';
import userRoutes from './src/routes/userRoutes.js'
import cors from 'cors'
dotenv.config();

const app = express();

//MongoDB Connection
ConnectDB();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// test route
app.get('/',(req,res)=>{
    res.json({message : "PathForge API is Running"})
})



app.use("/api/auth", authRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/user", userRoutes);
app.use(errorHandler);


const PORT = process.env.PORT || 4000

app.listen(PORT,()=>{
    console.log(`🚀 Server Running on PORT : ${PORT}`)
})