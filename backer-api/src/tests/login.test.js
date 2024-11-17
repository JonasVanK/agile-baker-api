import { Login } from '../controllers/authController';
import AppDataSource from '../ormconfig';
import { generateAccessToken } from '../services/JwtHandler';
import jwt from 'jsonwebtoken';
import { hashPassword } from '../utils/hashPassword'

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
    // Mock request en response objecten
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

  it('Should return 400 if invalid username format', async () => {
    req.body.username = "";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid username format. Use firstname.lastname.' });
  });

  it('Should return 400 if password not given', async () => {
    req.body.password = "";
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'No password given.' });
  });

  it('Should return 404 if user is not found', async () => {
    // Mock de getRepository en findOne methoden
    const mockFindOne = jest.fn().mockResolvedValue(null);
    AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

    await Login(req, res);

    expect(mockFindOne).toHaveBeenCalledWith({
      where: { person: { first_name: 'john', last_name: 'doe' } },
      relations: ['person']
    });
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
  });

  it('Should find user and continue if user exists', async () => {
    // Mock user object
    const mockUser = {
      people_id: 1,
      person: { first_name: 'john', last_name: 'doe' },
      password: 'hashedPassword'
    };

    const mockFindOne = jest.fn().mockResolvedValue(mockUser);
    AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

    await Login(req, res);

    expect(mockFindOne).toHaveBeenCalledWith({
      where: { person: { first_name: 'john', last_name: 'doe' } },
      relations: ['person']
    });

    expect(res.status).not.toHaveBeenCalledWith(404);
  });

  it('Should return 401 if invalid credentials', async () => {
    req.body.password = "123";
    const mockUser = {
        people_id: 1,
        person: { first_name: 'john', last_name: 'doe' },
        password: 'hashedPassword'
      };
  
      const mockFindOne = jest.fn().mockResolvedValue(mockUser);
      AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });
    await Login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
  });
  
  
  it('Should generate access and refresh tokens, set refresh token cookie and respond with access token', async () => {
    console.log("tes")
    const mockUser = {
      people_id: 1,
      person: { first_name: 'john', last_name: 'doe' },
      password: 'hashedPassword',
      is_admin: true,
      active: true,
      image: 'image_url'
    };
    hashPassword.mockReturnValue('hashedPassword')
    const mockFindOne = jest.fn().mockResolvedValue(mockUser);
    AppDataSource.getRepository.mockReturnValue({ findOne: mockFindOne });

    const mockAccessToken = 'mockAccessToken';
    const mockRefreshToken = 'mockRefreshToken';
    generateAccessToken.mockReturnValueOnce(mockAccessToken).mockReturnValueOnce(mockRefreshToken);

    // Mock de return value van jwt.sign (voor testvalidatie)
    jwt.sign.mockReturnValueOnce(mockAccessToken).mockReturnValueOnce(mockRefreshToken);

    // Voer de login uit
    await Login(req, res);

    // Logging om te zien of de cookie wordt aangeroepen
    //console.log('res.cookie calls:', res.cookie.mock.calls); // Debugging output

    // Controleer of de cookie wordt aangeroepen
    expect(res.cookie).toHaveBeenCalledWith('refreshToken', 'mockRefreshToken', { httpOnly: true, secure: true });

    // Controleer of res.json is aangeroepen met het access token
    expect(res.json).toHaveBeenCalledWith({ accesToken: mockAccessToken });

    // Controleer dat res.status niet is aangeroepen met 500 (geen serverfout)
    expect(res.status).not.toHaveBeenCalledWith(500);

    // Controleer of jwt.sign correct is aangeroepen voor het accessToken
    expect(jwt.sign).toHaveBeenCalledWith(
      {
        id: 1,
        firstName: 'john',
        lastName: 'doe',
        isAdmin: true,
        active: true,
        image: 'image_url'
      },
      process.env.TOKEN_SECRET, 
      { expiresIn: '900s' }
    );

    // Controleer of jwt.sign correct is aangeroepen voor het refreshToken
    expect(jwt.sign).toHaveBeenCalledWith(
      {
        id: 1,
        firstName: 'john',
        lastName: 'doe',
        isAdmin: true,
        active: true,
        image: 'image_url'
      },
      process.env.REFRESH_TOKEN_SECRET, 
      { expiresIn: '7d' }
    );
  });
});
