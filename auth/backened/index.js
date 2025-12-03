import express from 'express'
import dotenv from "dotenv"
import cors from "cors";
import cookieParser from 'cookie-parser';
import path from "path";
import { connectDB } from './db/connectDB.js';
import authRoutes from './routes/auth.route.js';
const __dirname = path.resolve();

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
    // Replace with your frontend URL
}));
app.use(express.json()) //allow ue to parse incoming requests:req.body
app.use(cookieParser()) //allows us to parse incoming cookies
app.use("/api/auth", authRoutes)
if (process.env.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));

	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

app.listen(PORT,()=>{
    connectDB()
    console.log("Server is running on port: ", PORT);
})


//  mongodb+srv://abdullah:rafi123@cluster0.zfsaijm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0