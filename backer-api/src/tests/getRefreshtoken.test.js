import { GetRefreshToken } from "../controllers/authController";
import { Request, Response, NextFunction } from "express";
import { generateAccessToken } from "../services/JwtHandler";
import jwt, { verify } from "jsonwebtoken"

jest.mock("jsonwebtoken", () => ({
  verify: jest.fn()
}));
jest.mock("../services/JwtHandler");

describe("GetRefreshToken middleware", () => {
  let req
  let res
  let next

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

    next = jest.fn();
  });

  it("should send 401 if no refreshtoken is provided", () => {
    GetRefreshToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("should send 403 if token is expired", () => {
    req.cookies = { refreshtoken: "expiredToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback({ name: "TokenExpiredError" }, undefined);
    });

    GetRefreshToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Refresh token expired");
    expect(next).not.toHaveBeenCalled();
  });

  it("should send 403 if token is invalid", () => {
    req.cookies = { refreshtoken: "invalidToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback({ name: "JsonWebTokenError" }, undefined);
    });

    GetRefreshToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Invalid token");
    expect(next).not.toHaveBeenCalled();
  });

  it("should generate and respond with a new access token on success", () => {
    req.cookies = { refreshtoken: "validToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback(null, { 
        id: 1,
        firstname: "John",
        lastName: "Doe",
        isAdmin: true,
        difficulty: true,
        active: true,
        image: "profile.jpg" });
    });

    generateAccessToken.mockReturnValueOnce("newAccessToken");

    GetRefreshToken(req, res, next);

    expect(res.cookie).toHaveBeenCalledWith("refreshToken", "validToken", {
      httpOnly: true,
      secure: true
    });
    expect(res.json).toHaveBeenCalledWith({ accesToken: "newAccessToken" });
    expect(next).toHaveBeenCalled();
  });
  it("should send 500 when error", () => {
    req.cookies = { refreshtoken: "validToken" };
    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback("errors", null);
    });

    generateAccessToken.mockReturnValueOnce("newAccessToken");

    GetRefreshToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(500);
    
  });
  it("should send 401 if cookies are undefined or no refreshtoken is provided", () => {
    req.cookies = undefined
    GetRefreshToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
    req.cookies = {}
    GetRefreshToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
    
  });
  it("should send 403 if user payload is invalid", () => {
    req.cookies = { refreshtoken: "validToken" };

    jwt.verify.mockImplementation((token, secret, options, callback) => {
      callback(null, { id: "123" }); // Missing required user fields
    });

    GetRefreshToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Invalid user");
    expect(next).not.toHaveBeenCalled();
  });

});
