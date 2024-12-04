import { Request, Response } from "express";
import jwt, { JwtPayload, VerifyErrors, VerifyOptions } from "jsonwebtoken";
import { generateAccessToken } from "../services/JwtHandler";
import { ValidateHashedPassword, ValidateLogin } from "../utils/validator";
import { MapJwtUser, MapUser } from "../services/mappers/userMapper";

import { ParseJwtErrorMessage } from "../utils/errorGenerator";
import { employeeAccess } from "../services/dependencyInjectionService";
const verifyOptions: VerifyOptions = {
  algorithms: ["HS256"],
};

export function GetRefreshToken(req: Request, res: Response): void {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    res
      .status(401)
      .json({
        errors: [
          { message: "Failed to re-authenticate, invalid refresh token" },
        ],
      });
    return;
  }

  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET as string,
    verifyOptions,
    (err: VerifyErrors | null, user: JwtPayload | string | undefined) => {
      if (err) {
        const errValue = ParseJwtErrorMessage(err);
        return res
          .status(errValue.status)
          .json({ errors: [{ message: errValue.message }] });
      }

      if (!user || typeof user !== "object" || !("first_name" in user)) {
        return res
          .status(403)
          .json({
            errors: [{ message: "Failed to re-authenticate, invalid user" }],
          });
      }

      const userType = MapJwtUser(user);
      const accessToken = generateAccessToken(userType, false);
      const resetRefreshToken = generateAccessToken(userType, true);
      SetCookie(res, resetRefreshToken);
      res.json({ accessToken });
    }
  );
}

export async function Login(req: Request, res: Response): Promise<void> {
  try {
    const { username, password } = req.body;

    if (!ValidateLogin(username, password, res)) return;

    const [first_name, last_name] = username.toLowerCase().split(".", 2);

    const user = await employeeAccess.getOneEmployee(first_name, last_name);
    if (!user) {
      res
        .status(404)
        .json({
          errors: [{ message: "Failed to login, invalid credentials" }],
        });
      return;
    }

    if (!ValidateHashedPassword(password, user, res)) return;

    const userType = MapUser(user);

    const accessToken = generateAccessToken(userType, false);
    const resetRefreshToken = generateAccessToken(userType, true);
    SetCookie(res, resetRefreshToken);
    res.json({ accessToken });
  } catch (err) {
    if (err instanceof Error) {
      res
        .status(500)
        .json({
          errors: [
            { message: `Failed to login, ${err.message.toLowerCase()}` },
          ],
        });
    }
    return;
  }
}

export async function Logout(req: Request, res: Response): Promise<void> {
  SetCookie(res, "");
  res.json({ message: "Logged out" });
}

function SetCookie(res: Response, resetRefreshToken: string) {
  if (process.env.DEV_ENV !== "dev_local")
    res.cookie("refreshToken", resetRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
  else
    res.cookie("refreshToken", resetRefreshToken, {
      httpOnly: true,
      secure: false,
    });
}
