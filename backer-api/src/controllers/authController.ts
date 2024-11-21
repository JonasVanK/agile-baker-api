import {  Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken"
import crypto from 'crypto'
import { generateAccessToken } from "../services/JwtHandler"
import { User } from '../types/index'
import { employees } from "../entities/employeeEntity";
import AppDataSource from "../ormconfig";
import { hashPassword } from "../utils/hashPassword"
  const verifyOptions: VerifyOptions = {
    algorithms: ['HS256']
  };

export function GetRefreshToken(req: Request, res: Response): void {
    const refreshtoken = req.cookies?.refreshToken;
    
    if (!refreshtoken) { 
      res.status(401).json({ error: 'Invalid refresh token' })
      return
    }
    jwt.verify(refreshtoken, process.env.REFRESH_TOKEN_SECRET as string, verifyOptions, (err: VerifyErrors | null, user: JwtPayload | string | undefined ) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
              return res.status(403).json({ error: 'Refresh token expired' });
              
            } else if (err.name === 'JsonWebTokenError') {
              return res.status(403).json({ error: 'Invalid token' });
            } else {
              return res.status(500).json({ error: 'Internal Server Error' });
            }
        }

        if (!user || typeof user !== 'object' || !('firstName' in user)) {
          return res.status(403).json({ error: 'Invalid user' });
          
        }
        const userType: User = {id: user.id, firstName: user.firstName, lastName: user.lastName, isAdmin: user.isAdmin, difficulty: user.difficulty, active: user.active, image: user.image} as User
        const accessToken = generateAccessToken(userType, false)
        const resetRefreshtoken = generateAccessToken(userType, true)
        SetCookie(res, resetRefreshtoken)       
        res.json({ accessToken })
        
    })
}
export async function Login(req: Request, res: Response): Promise<void> {
  try {
    const { username, password } = req.body;
    if (!username || typeof username !== 'string' || username.length > 100) {
      res.status(400).json({ message: 'Invalid username format. Username cannot exceed 100 characters.' });
      return;
    }
    if (!username || !username.includes('.') ) {
      res.status(400).json({ message: 'Invalid username format. Use firstname.lastname.' });
      return
    }
    
    if (!password || typeof password !== 'string') {
      res.status(400).json({ message: 'No password given.' });
      return
    }
    const [firstName, lastName] = username.split('.',2);
    if (!firstName || !lastName || firstName.trim().length === 0 || lastName.trim().length === 0) {
      res.status(400).json({ message: 'Invalid username format. First and last name are required.' });
      return;
    }
    const userRepo = AppDataSource.getRepository(employees)
    
    const user = await userRepo.findOne({where: {person: {first_name:firstName, last_name:lastName}}, relations: ['person']})
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return
    }
    
    const hashedPassword = hashPassword(password, user.people_id + "_" + user.person.first_name);
    const hashPasswordBuffer = Buffer.from(hashedPassword, 'utf8');
    const storedPasswordHashBuffer = Buffer.from(user.password, 'utf8'); 
    if (hashPasswordBuffer.length !== storedPasswordHashBuffer.length || !crypto.timingSafeEqual(hashPasswordBuffer, storedPasswordHashBuffer)) {
      
      res.status(401).json({ message: 'Invalid credentials' });
      return
    }
    
    const userType: User = {
      id: user.people_id,
      firstName: user.person.first_name,
      lastName: user.person.last_name,
      isAdmin: user.is_admin,
      active: user.active,
      image: user.image
    } as User
    const accessToken = generateAccessToken(userType, false)
    const resetRefreshtoken = generateAccessToken(userType, true)
    SetCookie(res, resetRefreshtoken)
    res.json({accessToken})
  } catch(err) {
    if (err instanceof Error) {
      res.status(500).json({ message: err.message });
    }  
    return
  } 
}

export async function Logout(req: Request, res: Response): Promise<void> {
  SetCookie(res, "")
  res.json({message: "logged out"})
 }


function SetCookie(res: Response , resetRefreshtoken: string){
  if(process.env.DEV_ENV !== 'dev_local')
    res.cookie('refreshToken', resetRefreshtoken,{httpOnly: true, secure: true, sameSite: "none"})
  else
    res.cookie('refreshToken', resetRefreshtoken,{httpOnly: true, secure: false})
}