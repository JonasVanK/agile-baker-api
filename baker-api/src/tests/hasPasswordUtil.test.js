import { hashPassword } from '../utils/hashPassword';

describe('hashPassword function', () => {
  it('should return the correct hashed password', () => {
    const password = 'testPassword';
    const salt = 'testSalt';
    const hashedPassword = 'ee0dfd4acaefcb1e0cc37845c4b206141ff4f3626499ec5b81d20c05cc3dfff4'
  
    const result = hashPassword(password, salt);
    
    expect(result).toBe(hashedPassword);
  });
});
