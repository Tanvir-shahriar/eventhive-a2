import type { Request, Response, NextFunction, RequestHandler } from 'express';
import bcrypt from 'bcryptjs';
import { passwordHelpers } from '../../utils/passwordHelpers';
import pool from '../../config/db';
import { authService } from './auth.service';

const register: RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.register(req.body);
        res.send({
            success: true,
            message: "User registered successfully",
            data: result
        });
    }
    catch (error: unknown) {
        res.send({
            success: false,
            message: "Error registering user",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
}

const login: RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;


        const result = await authService.login(email, password);
        if (!result) {
            res.status(401).send({
                success: false,
                message: "Error logging in user",
                error: "Invalid email or password"
            });
            return;
        }

        const { user, token } = result;
        if (!user) {
            res.status(401).send({
                success: false,
                message: "Error logging in user",
                error: "Invalid email or password"
            });
            return;
        }

        res.send({
            success: true,
            message: "User logged in successfully",
            data: { token, user }
        });
    }
    catch (error: unknown) {
        console.error("Error logging in user", error);
        res.status(500).send({
            success: false,
            message: "Error logging in user",
            error: "Internal server error"
        });
    }
}

export const authController = { register, login }