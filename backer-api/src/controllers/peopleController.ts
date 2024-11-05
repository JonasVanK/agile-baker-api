import { Response, Request } from "express"
import { query } from '../database/db';

export const getPerson = async (req: Request, res: Response): Promise<void> => {
    
      res.status(200).json({
        status: 'success',
        data: ["yes"],
    })
}
    