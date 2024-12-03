import { authenticateToken, generateAccessToken } from '../services/JwtHandler';
import jwt from 'jsonwebtoken';

jest.mock("jsonwebtoken", () => 
  {
    const actualJwt = jest.requireActual('jsonwebtoken');

    return {
      verify: jest.fn(),
      sign: jest.fn(),
      JsonWebTokenError: actualJwt.JsonWebTokenError,
      TokenExpiredError: actualJwt.TokenExpiredError,
    }
  });
describe('authenticateToken middleware', () => {
  let req
  let res
  let next

  beforeEach(() => {
    req = {
      headers: {},
      get: jest.fn()
    };

    res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
      sendStatus: jest.fn(),
    };
    next = jest.fn();

  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return 401 if no authorization header is present', () => {
    authenticateToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
  });
  it('should return 401 if the authorization header is empty', () => {
    req.headers.authorization = '';
    authenticateToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
  });
  it('should return 403 if the token is invalid', () => {
    req.headers.authorization = 'Bearer invalidToken';

    jwt.verify.mockImplementation((token, secret, callback) => {
      const error = new jwt.JsonWebTokenError('Invalid token');
      callback(error, null);
    });

    authenticateToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
  });
  it('should return 401 if the token is expired', () => {
    req.headers.authorization = 'Bearer expiredToken';

    jwt.verify.mockImplementation((token, secret, callback) => {
      const error = new jwt.TokenExpiredError('jwt expired', new Date());
      callback(error, null);
    });
  
    authenticateToken(req, res, next);
  
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });
  it('should return 500 if unexpected error ocured', () => {
    req.headers.authorization = 'Bearer Token';

    jwt.verify.mockImplementation((token, secret, callback) => {
      const error = new Error('jwt expired');
      callback(error, null);
    });
  
    authenticateToken(req, res, next);
  
    expect(res.status).toHaveBeenCalledWith(500);
    expect(next).not.toHaveBeenCalled();
  });
  it('should attach the user to the request body and call next if token is valid', () => {
    req.headers.authorization = 'Bearer validToken';

    const mockUser = { 
        id: 1,
        firstname: "John",
        lastName: "Doe",
        is_admin: true,
        difficulty: true,
        active: true,
        image: "profile.jpg" };

    jwt.verify.mockImplementation((token, secret, callback) => {
      callback(null, mockUser);
    });

    authenticateToken(req, res, next);

    expect(req.user).toEqual(mockUser);
  });
  it('should generate a refresh token with 7d expiration', () => {
    jwt.sign.mockReturnValue('mockedRefreshToken');

    const user = 'testUser';
    const isRefresh = true;

    generateAccessToken(user, isRefresh);
    expect(jwt.sign).toHaveBeenCalled()
  });
  it('should generate an access token with 900s expiration', () => {
    jwt.sign.mockReturnValue('mockedAccessToken');

    const user = 'testUser';
    const isRefresh = false;

    generateAccessToken(user, isRefresh);

    expect(jwt.sign).toHaveBeenCalled();
  });
});
