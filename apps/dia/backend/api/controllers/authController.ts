import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/userModel';

interface JwtPayload {
    user_id: string;
    email: string;
}

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const token = req.headers["x-access-token"] as string;

        if (!token || !process.env.TOKEN_KEY) {
            return res.status(401).send({
                status_code: 401,
                message: "Invalid Token",
            });
        }

        const decoded = jwt.verify(token, process.env.TOKEN_KEY) as JwtPayload;
        const existingUser = await User.findOne();

        if (decoded && existingUser?._id?.toString() === decoded.user_id) {
            await User.deleteMany({});
            const encryptedPassword = await bcrypt.hash(password, 10);

            await User.create({
                email: email.toLowerCase(),
                password: encryptedPassword,
            });

            return res.status(200).send({
                status_code: 200,
                message: "User Added/Updated",
            });
        }

        return res.status(401).send({
            status_code: 401,
            message: "Invalid Token",
        });
    } catch (error) {
        return res.status(500).send({
            status_code: 500,
            message: "Something went wrong.",
            data: error,
        });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne();

        if (user && user.email === email && (await bcrypt.compare(password, user.password))) {
            if (!process.env.TOKEN_KEY) {
                throw new Error("TOKEN_KEY is not defined");
            }

            const token = jwt.sign(
                { user_id: user._id, email },
                process.env.TOKEN_KEY,
                { expiresIn: "30m" }
            );

            return res.status(200).send({
                status_code: 200,
                message: "Token created",
                token: token,
            });
        }

        return res.status(400).send({
            status_code: 400,
            message: "Invalid credentials",
        });
    } catch (error) {
        return res.status(500).send({
            status_code: 500,
            message: "Something went wrong.",
            data: error,
        });
    }
};