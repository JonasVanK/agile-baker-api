import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken"
import { generateAccessToken } from "../services/JwtHandler"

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
        res.sendStatus(401)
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

        const accesToken = generateAccessToken("test", false)
        const resetRefreshtoken = generateAccessToken("user.username", true)

        res.cookie('refreshToken', refreshtoken,{httpOnly: true, secure: true})

        
        res.json({ accesToken })
        next()
    })
}