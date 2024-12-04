import { ParseJwtErrorMessage, databaseErrorResolver } from "../utils/errorGenerator";

describe("ParseJwtErrorMessage", () => {
  it("should return an error message and status for a TokenExpiredError", () => {
    const mockError = new Error();
    mockError.name = "TokenExpiredError";

    const result = ParseJwtErrorMessage(mockError);

    expect(result).toEqual({
      message: "Failed to re-authenticate, refresh token expired",
      status: 403,
    });
  });

  it("should return an error message and status for a JsonWebTokenError", () => {
    const mockError = new Error();
    mockError.name = "JsonWebTokenError";

    const result = ParseJwtErrorMessage(mockError);

    expect(result).toEqual({
      message: "Failed to re-authenticate, invalid token",
      status: 403,
    });
  });

  it("should return a generic error message and status for any other error", () => {
    const mockError = new Error("Unknown error");

    const result = ParseJwtErrorMessage(mockError);

    expect(result).toEqual({
      message: "Failed to re-authenticate, internal server error",
      status: 500,
    });
  });
});

describe("databaseErrorResolver", () => {
  it("should throw the error message if it's an instance of Error and doesn't include 'Database'", () => {
    const mockError = new Error("Some other error");

    expect(() =>
      databaseErrorResolver(mockError, "Custom database error")
    ).toThrow("Some other error");
  });

  it("should throw the custom error message if the error message includes 'Database'", () => {
    const mockError = new Error("Database connection failed");

    expect(() =>
      databaseErrorResolver(mockError, "Custom database error")
    ).toThrow("Custom database error");
  });

  it("should throw the custom error message for non-error objects", () => {
    const mockError = "This is not an Error instance";

    expect(() =>
      databaseErrorResolver(mockError, "Custom database error")
    ).toThrow("Custom database error");
  });
});
