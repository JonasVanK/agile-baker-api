import { Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken"
import crypto from 'crypto'
import { generateAccessToken } from "../services/JwtHandler"
import { User } from '../types/index'
import { employees } from "../entities/employeesEntity";
import AppDataSource from "../ormconfig";
import { hashPassword } from "../utils/hashPassword"


const verifyOptions: VerifyOptions = {
  algorithms: ['HS256']
};

export function GetRefreshToken(req: Request, res: Response): void {
  const refreshtoken = req.cookies?.refreshToken;

  if (!refreshtoken) {
    res.status(401).json({ errors: [{ message:'Failed to re-authenticate, invalid refresh token' }] });
    return
  }

  jwt.verify(refreshtoken, process.env.REFRESH_TOKEN_SECRET as string, verifyOptions, (err: VerifyErrors | null, user: JwtPayload | string | undefined) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(403).json({ errors: [{ message: 'Failed to re-authenticate, refresh token expired' }] });
      } else if (err.name === 'JsonWebTokenError') {
        return res.status(403).json({ errors: [{ message: 'Failed to re-authenticate, invalid token' }] });
      } else {
        return res.status(500).json({ errors: [{ message: 'Failed to re-authenticate, internal server error' }] });
      }
    }

    if (!user || typeof user !== 'object' || !('first_name' in user)) {
      return res.status(403).json({ errors: [{ message: 'Failed to re-authenticate, invalid user' }] });
    }

    const userType: User = { id: user.id, first_name: user.first_name, last_name: user.last_name, is_admin: user.is_admin, difficulty: user.difficulty, active: user.active, image: user.image } as User
    const accessToken = generateAccessToken(userType, false)
    const resetRefreshToken = generateAccessToken(userType, true)
    SetCookie(res, resetRefreshToken)
    res.json({ accessToken })
  })
}

export async function Login(req: Request, res: Response): Promise<void> {
  try {
    const { username, password } = req.body;
    if (!username || typeof username !== 'string' || username.length > 100) {
      res.status(400).json({ errors: [{ message: 'Failed to login, invalid username format username cannot exceed 100 characters' }] });
      return;
    }

    if (!username || !username.includes('.')) {
      res.status(400).json({ errors: [{ message: 'Failed to login, invalid username format use first_name.last_name' }] });
      return
    }

    if (!password || typeof password !== 'string') {
      res.status(400).json({ errors: [{ message: 'Failed to login, no password given' }] });
      return
    }

    const [first_name, last_name] = username.toLowerCase().split('.', 2);
    if (!first_name || !last_name || first_name.trim().length === 0 || last_name.trim().length === 0) {
      res.status(400).json({ errors: [{ message: 'Failed to login, invalid username format first and last name are required' }] });
      return;
    }

    const userRepo = AppDataSource.getRepository(employees)

    const user = await userRepo.findOne({ where: { person: { first_name, last_name } }, relations: ['person'] })
    if (!user) {
      res.status(404).json({ errors: [{ message: 'Failed to login, invalid credentials' }] });
      return
    }

    const hashedPassword = hashPassword(password, user.people_id + "_" + user.person.first_name);
    const hashedPasswordBuffer = Buffer.from(hashedPassword, 'utf8');
    const storedPasswordHashBuffer = Buffer.from(user.password, 'utf8');
    if (hashedPasswordBuffer.length !== storedPasswordHashBuffer.length || !crypto.timingSafeEqual(hashedPasswordBuffer, storedPasswordHashBuffer)) {
      res.status(401).json({ errors: [{ message: 'Failed to login, invalid credentials' }] });
      return
    }

    const userType: User = {
      id: user.people_id,
      first_name: user.person.first_name,
      last_name: user.person.last_name,
      is_admin: user.is_admin,
      active: user.active,
      image: user.image
    } as User

    const accessToken = generateAccessToken(userType, false)
    const resetRefreshToken = generateAccessToken(userType, true)
    SetCookie(res, resetRefreshToken)
    res.json({ accessToken })
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).json({ errors: [{ message: `Failed to login, ${err.message.toLowerCase()}` }] });
    }
    return
  }
}

export async function Logout(req: Request, res: Response): Promise<void> {
  SetCookie(res, "")
  res.json({ message: "Logged out" });
}

function SetCookie(res: Response, resetRefreshToken: string) {
  if (process.env.DEV_ENV !== 'dev_local')
    res.cookie('refreshToken', resetRefreshToken, { httpOnly: true, secure: true, sameSite: "none" })
  else
    res.cookie('refreshToken', resetRefreshToken, { httpOnly: true, secure: false })
}