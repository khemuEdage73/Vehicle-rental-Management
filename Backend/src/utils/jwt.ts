import jwt, { JwtPayload } from "jsonwebtoken"


type AccessTokenPayload = {
  userId: string;
};

type RefreshTokenPayload = {
  userId: string;
};

export const generateAccessToken = (
  userId: string
) => {
  return jwt.sign(
    {
      userId,
    },
    process.env.JWT_ACCESS_SECRET!,
    {
      expiresIn: "15m",
    }
  );
};


export const generateRefreshToken = (userId : string): string =>{
    const refreshSecret = process.env.JWT_REFRESH_SECRET;

     if (!refreshSecret) {
    throw new Error("JWT_ACCESS_SECRET is not defined");
  }

  return jwt.sign(
    {userId},
    refreshSecret,
    {expiresIn:"7d"}
  )
}

