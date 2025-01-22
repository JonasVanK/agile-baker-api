import jwt, { JwtPayload, VerifyErrors } from "jsonwebtoken"
import { NextFunction, Response } from 'express';
import { AuthenticatedRequest, User } from '../types/index'

export function generateAccessToken(user: User, isRefresh: boolean) {
  if (isRefresh) {
    return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d' })
  }
  return jwt.sign(user, process.env.TOKEN_SECRET as string, { expiresIn: '900s' })
}

export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const requestOrigin = req.get('Origin') || req.get('Referer') || '';
  if (requestOrigin.startsWith(process.env.DOC_ORIGIN as string)) {
    next();
    return
  }
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (token == null || token.length === 0) {
    res.status(401).json({ errors: [{ message: 'Failed to authenticate, bearer token has not been given' }] });
    return
  }

  jwt.verify(token, process.env.TOKEN_SECRET as string, (err: VerifyErrors | null, user: JwtPayload | string | undefined) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ errors: [{ message: 'Failed to authenticate, token has expired' }] });
      }
      if (err.name === 'JsonWebTokenError') {
        return res.status(403).json({ errors: [{ message: 'Failed to authenticate, invalid token' }] });
      }
      return res.status(500).json({ errors: [{ message: 'Failed to authenticate, internal server error' }] });
    }

    req.user = user as User
    next()
  })
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getUserFromHeader(req: any): User | null {
  console.log('request: ' + req)
  console.log(req.raw.headers.authorization)
  const authHeader = req.raw.headers.authorization
  console.log('authHeader: ' + authHeader)
  const token = authHeader && authHeader.split(' ')[1]
  console.log('token: ' + token)
  if (token == null || token.length === 0) {
    return null
  }
  try {
    const user =  jwt.verify(token, process.env.TOKEN_SECRET as string) as User
    console.log(user)
    return user
  } catch {
    return null
  }
  
}