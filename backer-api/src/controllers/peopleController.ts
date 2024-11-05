import { Response, Request } from "express"
import { query } from '../database/db';

export const getPersons = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await query('SELECT * FROM "Bakerij"."people"');
      res.status(200).json({
        status: 'success',
        data: result.rows,
      });
    } catch (err) {
      console.error(err);
      res.status(500).send('Internal Server Error');
    }
  };
    