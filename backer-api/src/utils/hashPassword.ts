import { createHmac } from "node:crypto";

export const hashPassword = (password: string, salt: string) =>{
    return createHmac('sha256', salt)
      .update(password)
      .digest('hex');
  }