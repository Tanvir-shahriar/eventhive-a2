import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from '../config/index.js';

const jwtSecret = config.jwt_secret;

if (!jwtSecret) {
    throw new Error('JWT secret is not configured');
}

const generateToken = (payload: JwtPayload) => {
    return jwt.sign(payload, jwtSecret, { expiresIn: '1d' });
};

const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, jwtSecret);
    } catch (error) {
        throw new Error('Invalid token');
    }
};

export const jwtHelper = { generateToken, verifyToken };
