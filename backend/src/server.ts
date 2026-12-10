
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
dotenv.config();



const app = express();

const PORT = process.env.PORT || 5000;


app.use(    //resolving cors isssue
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRoutes);





app.listen(PORT, () => {
  console.log(`DEVNIX backend running on port ${PORT}`);
});
