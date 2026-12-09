import type { Request, Response, NextFunction, RequestHandler } from 'express';
import { authService } from './auth.service';
import AppError from '../../utils/appError';

const register: RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password, role = 'attendee' } = req.body;

        if (role !== 'attendee' && role !== 'organizer') {
            throw new AppError(400, 'Role must be attendee or organizer');
        }

        const result = await authService.register({ name, email, password, role });

        res.status(201).send({
            success: true,
            message: 'User registered successfully',
            data: result
        });
    }
    catch (error: unknown) {
        next(error);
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