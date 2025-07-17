import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
    user?: any;
}

const config = process.env;

const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token =
        req.body?.token || req.query?.token || req.headers["x-access-token"];

    if (!token) {
        let response = {
            status_code: 403,
            message: "A token is required for authentication",
        };
        return res.status(403).send(response);
    }
    try {
        const decoded = jwt.verify(token as string, config.TOKEN_KEY || 'your-secret-key');
        req.user = decoded;
    } catch (err) {
        let response = {
            status_code: 401,
            message: "Invalid Token",
        };
        return res.status(401).send(response);
    }
    return next();
};

export default verifyToken;
