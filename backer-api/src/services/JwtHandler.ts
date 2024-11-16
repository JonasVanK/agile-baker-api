import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from 'express';
export function generateAccessToken(user: string, isRefresh: boolean) {
    if (isRefresh) {
        return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d'})
    }
    return jwt.sign(user, process.env.TOKEN_SECRET as string, { expiresIn: '900s'})
}
export function authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    
    if (token == null) {
        res.sendStatus(401)
        return
    }
    jwt.verify(token, process.env.TOKEN_SECRET as string, (err: any, user: any) => {
        if (err) return res.sendStatus(403)
        req.body = user
        next()
    })
}