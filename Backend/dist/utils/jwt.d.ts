type AccessTokenPayload = {
    userId: string;
};
type RefreshTokenPayload = {
    userId: string;
};
export declare const generateAccessToken: (userId: string) => string;
export declare const generateRefreshToken: (userId: string) => string;
export declare const verifyAccessToken: (token: string) => AccessTokenPayload | null;
export declare const verifyRefreshToken: (token: string) => RefreshTokenPayload | null;
export {};
//# sourceMappingURL=jwt.d.ts.map