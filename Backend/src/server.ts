import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);


import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import connectToDB from "./config/database";
import cookieParser from "cookie-parser";
import cors from "cors"

import { errorMiddleware } from "./middlewares/error.middleware";
import authRoutes from "./routes/auth.routes"
import vehicleRoutes from "./routes/vehicle.routes"
import bookingRoutes from "./routes/booking.routes"
import reviewRoutes from "./routes/review.routes";
import categoryRoutes from "./routes/category.routes"
import locationRoutes from "./routes/location.routes"
import dashboardRoutes from "./routes/dashboard.route"
import paymentRoutes from "./routes/payment.route"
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
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/payments", paymentRoutes);


app.use(errorMiddleware);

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
