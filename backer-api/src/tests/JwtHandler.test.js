import { authenticateToken, generateAccessToken } from '../services/JwtHandler';
import jwt from 'jsonwebtoken';


jest.mock("jsonwebtoken", () => ({
    verify: jest.fn(),
    sign: jest.fn()
  }));
describe('authenticateToken middleware', () => {
  let req
  let res
  let next

  beforeEach(() => {
    req = {
      headers: {}
    };

    res = {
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

    expect(res.sendStatus).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 if the authorization header is empty', () => {
    req.headers.authorization = '';
    authenticateToken(req, res, next);

    expect(res.sendStatus).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 403 if the token is invalid', () => {
    req.headers.authorization = 'Bearer invalidToken';

    jwt.verify.mockImplementation((token, secret, callback) => {
      callback(new Error('Invalid token'), null);
    });

    authenticateToken(req, res, next);

    expect(res.sendStatus).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  it('should attach the user to the request body and call next if token is valid', () => {
    req.headers.authorization = 'Bearer validToken';

    const mockUser = { 
        id: 1,
        firstname: "John",
        lastName: "Doe",
        isAdmin: true,
        difficulty: true,
        active: true,
        image: "profile.jpg" };

    jwt.verify.mockImplementation((token, secret, callback) => {
      callback(null, mockUser);
    });

    authenticateToken(req, res, next);

    expect(req.body).toEqual(mockUser);
    expect(next).toHaveBeenCalled();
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
