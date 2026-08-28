import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);


import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import connectToDB from "./config/database";
import cookieParser from "cookie-parser";
import cors from "cors"

import authRoutes from "./routes/auth.routes"

const app = express();
const PORT = process.env.PORT || 3000;

//middlewares
app.use(cors(
  {
    origin: "http://localhost:5173",
    credentials: true,
  }
));
app.use(express.json());
app.use(cookieParser())

app.get("/", (req: Request, res: Response) => {
  res.send("Vehicle rental management");
});

app.get("/", (req: Request, res: Response) => {
  res.send("Vehicle Rental Management API");
});

app.use("/api/auth", authRoutes);


// start server
const startServer = async () => {
  try {
    await connectToDB();
    app.listen(PORT, () => {
      console.log(`server running on port : ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};
startServer();
