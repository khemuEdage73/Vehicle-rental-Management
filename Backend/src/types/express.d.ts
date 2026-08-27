//this is typescript declaration file
import "express"
 //JwtPayload represents the standard data that can exist inside a decoded JWT



declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export {};


