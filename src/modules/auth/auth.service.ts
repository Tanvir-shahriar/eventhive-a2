import { passwordHelpers } from "../../utils/passwordHelpers.js";
import pool from "../../config/db.js";
import type { IUser } from "./auth.interface.js";
import jwt, { type SignOptions } from 'jsonwebtoken';
import { jwtHelper } from "../../utils/jwtHelper.js";
import AppError from "../../utils/appError.js";
import config from "../../config/index.js";

const register = async (payLoad : IUser) => {
    try{
        const {name, email, password, role} = payLoad;
        const hashedPassword = await passwordHelpers.hashPassword(password);
        const result = await pool.query('INSERT INTO new_users1 (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at, updated_at', [name, email, hashedPassword, role]);
        return result.rows[0];
    }
    catch(error : unknown){
        throw new Error("Error registering user");
    }
}

const login = async (loginEmail : string, password : string) => {
    const result = await pool.query('SELECT id, name, email, password, role, created_at FROM new_users1 WHERE email = $1', [loginEmail]);
    if(result.rows.length === 0){
        return null;
    }

    const user = result.rows[0];
    const isPasswordValid = await passwordHelpers.compareHash(password, user.password);
    if (!user || !isPasswordValid) {
        throw new AppError(401, 'Invalid email or password');
    }
    const { id, name, email, role } = user;
    const jwtSecret = config.jwtSecret;
    if (!jwtSecret) {
        throw new AppError(500, 'JWT secret is not configured');
    }
    
    const token = jwtHelper.generateToken({id : user.id, email : user.email, role : user.role});

    return {token, user : { id, name, email, role }};
}

export const authService = { register, login }
