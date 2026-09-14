import { Request, Response } from "express";
import { createPaymentOrder, verifyPayment } from "../services/payment.service";

export const createPaymentController = async(
    req: Request,
    res: Response
)=>{
    try {
         if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { bookingId } = req.body;

    if (!bookingId || typeof bookingId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required",
      });
    }

     const payment = await createPaymentOrder(
      bookingId,
      req.userId,
    );

     return res.status(201).json({
      success: true,
      message: "Payment order created successfully",
      data: payment,
    });
    } catch (error) {
         console.error("Create payment order error:", error);

    if (error instanceof Error && "statusCode" in error) {
      return res.status(
        (error as { statusCode: number }).statusCode,
      ).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create payment order",
    });
    }
}



export const verifyPaymentController = async(
    req: Request, 
    res: Response   
)=>{
    try {
        if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const {
      bookingId,
      razorpayPaymentId,
      razorpayOrderId,
      razorpaySignature,
    } = req.body;


    if (
      !bookingId ||
      typeof bookingId !== "string" ||
      !razorpayPaymentId ||
      typeof razorpayPaymentId !== "string" ||
      !razorpayOrderId ||
      typeof razorpayOrderId !== "string" ||
      !razorpaySignature ||
      typeof razorpaySignature !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are required",
      });
    }


    const payment = await verifyPayment(
      bookingId,
      req.userId,
      razorpayPaymentId,
      razorpayOrderId,
      razorpaySignature,
    );

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      data: payment,
    });
    } catch (error) {
        console.error("Payment verification error:", error);

    if (error instanceof Error && "statusCode" in error) {
      return res.status(
        (error as { statusCode: number }).statusCode,
      ).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
    }
}