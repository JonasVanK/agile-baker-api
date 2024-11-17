import { hashPassword } from '../utils/hashPassword';
import { createHmac } from 'node:crypto';

describe('hashPassword function', () => {
  it('should return the correct hashed password', () => {
    const password = 'testPassword';
    const salt = 'testSalt';
    
    const expectedHash = createHmac('sha256', salt)
                          .update(password)
                          .digest('hex');
    
    const result = hashPassword(password, salt);
    
    expect(result).toBe(expectedHash);
  });
});
