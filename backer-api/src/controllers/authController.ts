import {  Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken"
import { generateAccessToken } from "../services/JwtHandler"
import { User } from '../types/index'
import { Employee } from "../entities/employeeEntity";
import AppDataSource from "../ormconfig";
import { createHmac } from "node:crypto";
  const verifyOptions: VerifyOptions = {
    algorithms: ['HS256']
  };

  const hashPassword = (password: string, salt: string) =>{
    return createHmac('sha256', salt)
      .update(password)
      .digest('hex');
  }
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
        const accesToken = generateAccessToken(userType, false)
        const resetRefreshtoken = generateAccessToken(userType, true)
        res.cookie('refreshToken', resetRefreshtoken,{httpOnly: true, secure: true})

        
        res.json({ accesToken })
        
    })
}
export async function Login(req: Request, res: Response): Promise<void> {
  
  try {
    console.log(req.body)
    const { username, password } = req.body;
    const usernamePattern = /^[a-zA-Z]+(?:\.[a-zA-Z]+)+$/;
    if (!username || !usernamePattern.test(username)) {
      res.status(400).json({ message: 'Invalid username format. Use firstname.lastname.' });
      return
    }
    if (!password) {
      res.status(400).json({ message: 'No password given.' });
      return
    }
    const [firstName, lastName] = username.split('.');
    const userRepo = AppDataSource.getRepository(Employee)
    const user = await userRepo.findOne({where: {person: {first_name:firstName, last_name:lastName}}, relations: ['person']})
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return
    }
    
    const hashedPassword = hashPassword(password, user.people_id + "_" + user.person.first_name);

    if (hashedPassword !== user.password) {
      console.log(user.password)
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

    const accesToken = generateAccessToken(userType, false)
    const resetRefreshtoken = generateAccessToken(userType, true)
    res.cookie('refreshToken', resetRefreshtoken,{httpOnly: true, secure: true})
    res.json({accesToken: accesToken})
  } catch(err) {
    if (err instanceof Error) {
      res.status(500).json({ message: err.message });
    }
    
    return
  }
  
 
}