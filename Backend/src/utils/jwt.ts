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

// Verify Access Token
export const verifyAccessToken = (
  token: string
): AccessTokenPayload | null => {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
    );

    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "userId" in decoded
    ) {
      return decoded as AccessTokenPayload;
    }

    return null;
  } catch {
    return null;
  }
};

// Verify Refresh Token
export const verifyRefreshToken = (
  token: string
): RefreshTokenPayload | null => {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET!
    );

    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "userId" in decoded
    ) {
      return decoded as RefreshTokenPayload;
    }

    return null;
  } catch {
    return null;
  }
};