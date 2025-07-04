import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers["x-access-token"] as string;
    if (!token) {
        return res.status(403).json({
            status_code: 403,
            message: "A token is required for authentication",
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        (req as any).user = decoded;
        return next();
    } catch (err) {
        return res.status(401).json({
            status_code: 401,
            message: "Invalid Token",
        });
    }
}; 