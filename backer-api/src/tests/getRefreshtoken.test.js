import { GetRefreshToken } from "../controllers/authController";
import { generateAccessToken } from "../services/JwtHandler";
import jwt from "jsonwebtoken"

jest.mock("jsonwebtoken", () => ({
  verify: jest.fn()
}));
jest.mock("../services/JwtHandler");

describe("GetRefreshToken middleware", () => {
  let req
  let res

  beforeEach(() => {
    req = {
      cookies: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
      json: jest.fn(),
      sendStatus: jest.fn(),
      cookie: jest.fn()
    };
  });

  it("should send 401 if no refreshtoken is provided", () => {
    GetRefreshToken(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
  });

  it("should send 403 if token is expired", () => {
    req.cookies = { refreshToken: "expiredToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback({ name: "TokenExpiredError" }, undefined);
    });

    GetRefreshToken(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
  });

  it("should send 403 if token is invalid", () => {
    req.cookies = { refreshToken: "invalidToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback({ name: "JsonWebTokenError" }, undefined);
    });

    GetRefreshToken(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
  });

  it("should generate and respond with a new access token on success", () => {
    req.cookies = { refreshToken: "validToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback(null, { 
        id: 1,
        firstName: "John",
        lastName: "Doe",
        isAdmin: true,
        difficulty: true,
        active: true,
        image: "profile.jpg" });
    });

    generateAccessToken
      .mockReturnValueOnce("newAccessToken")
      .mockReturnValueOnce("newRefreshToken")

    GetRefreshToken(req, res);

    expect(res.cookie).toHaveBeenCalledWith("refreshToken", "newRefreshToken", {
      httpOnly: true,
      secure: true, 
      sameSite: "none"
    });
    expect(res.json).toHaveBeenCalledWith({ accessToken: "newAccessToken" });
  });
  it("should send 500 when error", () => {
    req.cookies = { refreshToken: "validToken" };
    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback("errors", null);
    });

    generateAccessToken.mockReturnValueOnce("newAccessToken");

    GetRefreshToken(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    
  });
  it("should send 401 if cookies are undefined or no refreshtoken is provided", () => {
    req.cookies = undefined
    GetRefreshToken(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).not.toHaveBeenCalled();
    req.cookies = {}
    GetRefreshToken(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).not.toHaveBeenCalled();
    
  });
  it("should send 403 if user payload is invalid", () => {
    req.cookies = { refreshToken: "validToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback(null, { id: "123" }); // Missing required user fields
    });

    GetRefreshToken(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
  });

});
