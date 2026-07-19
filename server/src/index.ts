import express , {Application , Request , Response} from 'express';
import mongoose from "mongoose"
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from "./routes/auth"
import syllabusRoutes from './routes/syllabus';
import studyplanRoutes from './routes/studyplan';

dotenv.config();


const app: Application = express();

app.use(express.json());


app.use(cors());

app.use("/api/auth" , authRoutes)
app.use('/api/syllabus', syllabusRoutes);
app.use('/api/studyplan', studyplanRoutes);

app.get("/", (req,res)=>{
    res.json("Hi there TS is Running FIne...")
})

const URL = process.env.MONGO_URI as string;
const PORT = process.env.PORT || 3000;

if (!URL) {
  throw new Error('MONGO_URI is not defined in .env');
}

mongoose.connect(URL)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('MongoDB connection failed:', err.message);
  });