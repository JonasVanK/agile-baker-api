import { authenticateToken, generateAccessToken } from '../services/JwtHandler';
import jwt from 'jsonwebtoken';
import { GetRefreshToken } from '../controllers/authController'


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

    const token = generateAccessToken(user, isRefresh);

    // Verify that jwt.sign was called correctly
    expect(jwt.sign).toHaveBeenCalledWith(
      user,
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: '7d' }
    );

    // Verify the returned token matches the mocked value
    expect(token).toBe('mockedRefreshToken');
  });
  it('should generate an access token with 900s expiration', () => {
    // Mock the return value of jwt.sign
    jwt.sign.mockReturnValue('mockedAccessToken');

    const user = 'testUser';
    const isRefresh = false;

    const token = generateAccessToken(user, isRefresh);

    // Verify that jwt.sign was called correctly
    expect(jwt.sign).toHaveBeenCalledWith(
      user,
      process.env.TOKEN_SECRET,
      { expiresIn: '900s' }
    );

    // Verify the returned token matches the mocked value
    expect(token).toBe('mockedAccessToken');
  });
});
