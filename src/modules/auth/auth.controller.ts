import type { Request, Response, NextFunction, RequestHandler } from 'express';
import bcrypt from 'bcryptjs';
import { passwordHelpers } from '../../utils/passwordHelpers';
import pool from '../../config/db';

const register : RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const {name, email, password, role} = req.body;
        const hashedPassword = passwordHelpers.hashPassword(password);
        const result = await pool.query('INSERT INTO new_users1 (name, email, password, role) VALUES ($1, $2, $3, $4)', [name, email, hashedPassword, role]);
        res.send({
            message: "User registered successfully",
            data: result
        });
    }
    catch(error : unknown){
        res.send({
            message: "Error registering user",
            data: error
        });
    }
}

export { register }