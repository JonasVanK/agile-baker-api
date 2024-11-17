import { Login } from '../controllers/authController';
import { query } from '../database/db';


jest.mock('../ormconfig', () => ({
    getRepository: jest.fn(),
  }));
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
});
