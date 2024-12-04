import { Login } from '../controllers/authController';
// import AppDataSource from '../ormconfig';
// import { generateAccessToken } from '../services/JwtHandler';
// import jwt from 'jsonwebtoken';
// import { hashPassword } from '../utils/hashPassword'

jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));
jest.mock('../services/JwtHandler', () => ({
  generateAccessToken: jest.fn(),
}));
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}));
jest.mock('../utils/hashPassword', () => ({
  hashPassword: jest.fn()
}))
describe('Login Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {
        username: 'john.doe',
        password: 'testPassword'
      }
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      cookie: jest.fn()
    };
  });
  afterEach(() => {
    jest.clearAllMocks();
  })
  it('should return 400 if invalid username format', async () => {
    req.body.username = "";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid username format username cannot exceed 100 characters or be shorter then 3' }] });
  });
  it('should return 400 if username to long', async () => {
    req.body.username = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid username format username cannot exceed 100 characters or be shorter then 3' }] });
  });
  it('should return 400 if username has no . sign', async () => {
    req.body.username = "papa";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid username format use first_name.last_name' }] });
  });
  it('should return 400 if username has no last name', async () => {
    req.body.username = "papa. ";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid username format first and last name are required' }] });
  });
  it('should return 400 if password not given', async () => {
    req.body.password = "";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, no password given' }] });
  })
  // it('should return 404 if user is not found', async () => {
  //   const mockFindOne = jest.fn().mockResolvedValue(null);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

  //   await Login(req, res);

  //   expect(mockFindOne).toHaveBeenCalledWith({
  //     where: { person: { first_name: 'john', last_name: 'doe' } },
  //     relations: ['person']
  //   });
  //   expect(res.status).toHaveBeenCalledWith(404);
  //   expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid credentials' }] });
  // });
  // it('should find user and continue if user exists', async () => {
  //   const mockUser = {
  //     people_id: 1,
  //     person: { first_name: 'john', last_name: 'doe' },
  //     password: 'hashedPassword'
  //   };

  //   const mockFindOne = jest.fn().mockResolvedValue(mockUser);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

  //   await Login(req, res);

  //   expect(mockFindOne).toHaveBeenCalledWith({
  //     where: { person: { first_name: 'john', last_name: 'doe' } },
  //     relations: ['person']
  //   });

  //   expect(res.status).not.toHaveBeenCalledWith(404);
  // });
  // it('should return 401 if invalid credentials', async () => {
  //   req.body.password = "123";
  //   const mockUser = {
  //     people_id: 1,
  //     person: { first_name: 'john', last_name: 'doe' },
  //     password: 'hashedPassword'
  //   };
  //   hashPassword.mockReturnValue("fuuuuck")
  //   const mockFindOne = jest.fn().mockResolvedValue(mockUser);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });
  //   await Login(req, res);

  //   expect(res.status).toHaveBeenCalledWith(401);
  //   expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid credentials' }] });
  // });
  // it('should return 401 if invalid credentials with the same length', async () => {
  //   req.body.password = "hashedPasswor2";
  //   const mockUser = {
  //     people_id: 1,
  //     person: { first_name: 'john', last_name: 'doe' },
  //     password: 'hashedPassword'
  //   };
  //   hashPassword.mockReturnValue("hashedPasswor2")
  //   const mockFindOne = jest.fn().mockResolvedValue(mockUser);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });
  //   await Login(req, res);

  //   expect(res.status).toHaveBeenCalledWith(401);
  //   expect(res.json).toHaveBeenCalledWith({ errors: [{ message: 'Failed to login, invalid credentials' }] });
  // });
  // it('should generate access and refresh tokens, set refresh token cookie and respond with access token', async () => {
  //   const mockUser = {
  //     people_id: 1,
  //     person: { first_name: 'John', last_name: 'Doe' },
  //     password: 'hashedPassword',
  //     is_admin: true,
  //     active: true,
  //     image: 'image_url'
  //   };
  //   hashPassword.mockReturnValue('hashedPassword')
  //   const mockFindOne = jest.fn().mockResolvedValue(mockUser);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

  //   const mockAccessToken = 'mockAccessToken';
  //   const mockRefreshToken = 'mockRefreshToken';
  //   generateAccessToken.mockReturnValueOnce(mockAccessToken).mockReturnValueOnce(mockRefreshToken);

  //   jwt.sign.mockReturnValueOnce(mockAccessToken).mockReturnValueOnce(mockRefreshToken);

  //   await Login(req, res);

  //   expect(res.cookie).toHaveBeenCalledWith('refreshToken', 'mockRefreshToken', { httpOnly: true, secure: true, sameSite: "none" });

  //   expect(res.json).toHaveBeenCalledWith({ accessToken: mockAccessToken });

  //   expect(res.status).not.toHaveBeenCalledWith(500);
  // });
  // it('should handle errors and return 500 status code', async () => {
  //   const mockError = new Error('Database error');

  //   const mockFindOne = jest.fn().mockRejectedValue(mockError);
  //   AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

  //   await Login(req, res);

  //   expect(res.status).toHaveBeenCalledWith(500);

  //   expect(res.json).toHaveBeenCalledWith({ errors: [{ message: "Failed to login, database error" }] });
  // });
});
