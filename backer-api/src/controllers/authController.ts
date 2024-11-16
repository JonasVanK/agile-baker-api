import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken"
import { generateAccessToken } from "../services/JwtHandler"
import { User } from '../types/index'

interface UserPayload {
    id: string;
    username: string;
    email: string;
  }
  const verifyOptions: VerifyOptions = {
    algorithms: ['HS256']
  };
export function GetRefreshToken(req: Request, res: Response, next: NextFunction): void {
    const refreshtoken = req.cookies?.refreshtoken;
    
    if (!refreshtoken) { 
        res.status(401)
        return
    }
    jwt.verify(refreshtoken, process.env.REFRESH_TOKEN_SECRET as string, verifyOptions, (err: VerifyErrors | null, user: JwtPayload | string | undefined ) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
              return res.status(403).send('Refresh token expired');
            } else if (err.name === 'JsonWebTokenError') {
              return res.status(403).send('Invalid token');
            } else {
              return res.status(500).send('Internal Server Error');
            }
        }
        if (!user || typeof user !== 'object' || !('firstname' in user)) {
          return res.status(403).send('Invalid user');
        }
        const userType: User = {id: user.id, firstName: user.firstname, lastName: user.lastName, isAdmin: user.isAdmin, difficulty: user.difficulty, active: user.active, image: user.image} as User
        const accesToken = generateAccessToken(userType, false)
        const resetRefreshtoken = generateAccessToken(userType, true)

        res.cookie('refreshToken', refreshtoken,{httpOnly: true, secure: true})

        
        res.json({ accesToken })
        next()
    })
}