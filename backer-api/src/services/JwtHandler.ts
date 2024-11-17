import jwt, { JwtPayload, VerifyErrors } from "jsonwebtoken"
import { NextFunction, Response } from 'express';
import { AuthenticatedRequest, User } from '../types/index'

export function generateAccessToken(user: User, isRefresh: boolean) {
    if (isRefresh) {
        return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d'})
    }
    return jwt.sign(user, process.env.TOKEN_SECRET as string, { expiresIn: '900s'})
}
export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    
    if (token == null || token.length === 0) {
        res.sendStatus(401)
        return
    }
    jwt.verify(token, process.env.TOKEN_SECRET as string, (err: VerifyErrors | null, user: JwtPayload | string | undefined) => {
        if (err) return res.sendStatus(403)
        req.user = user as User
        next()
    })
}