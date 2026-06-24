import jwt from "jsonwebtoken";

export const generateAccessToken = (
  userId: string
) => {
  return jwt.sign(
    {
      sub: userId,
      type: "access",
    },
    process.env.JWT_ACCESS_SECRET!,
    {
      expiresIn:
        process.env.JWT_ACCESS_EXPIRES_IN ||
        "15m",
    }
  );
};

export const generateRefreshToken = (
  userId: string
) => {
  return jwt.sign(
    {
      sub: userId,
      type: "refresh",
    },
    process.env.JWT_REFRESH_SECRET!,
    {
      expiresIn:
        process.env.JWT_REFRESH_EXPIRES_IN ||
        "7d",
    }
  );
};