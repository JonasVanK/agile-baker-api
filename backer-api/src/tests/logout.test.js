import { Logout } from '../controllers/authController';

describe('Logout Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {}; 
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      cookie: jest.fn(),
      clearCookie: jest.fn(),
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('Should clear the refreshToken cookie and return a success message', async () => {
    await Logout(req, res);
    expect(res.cookie).toHaveBeenCalledWith("refreshToken", "",{
        httpOnly: true,
        secure: true, 
        sameSite: "none"
      })
    expect(res.json).toHaveBeenCalledWith({ message: 'logged out' });
  });
});
