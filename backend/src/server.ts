
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
dotenv.config();
console.log(
  "GitHub Client ID loaded:",
  Boolean(process.env.GITHUB_CLIENT_ID)
);
console.log(
  "Database URL loaded:",
  Boolean(process.env.DATABASE_URL)
);

const app = express();

const PORT = process.env.PORT || 5000;


app.use(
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
