export const ParseJwtErrorMessage = (error: Error): {message:string, status:number} => {
    if (error.name === 'TokenExpiredError') {
        return {message: 'Failed to re-authenticate, refresh token expired', status: 403};
      } else if (error.name === 'JsonWebTokenError') {
        return {message: 'Failed to re-authenticate, invalid token', status: 403};
      } else {
        return { message: 'Failed to re-authenticate, internal server error', status: 500 };
      }
}
export const databaseErrorResolver = (error: unknown, customErrorString: string): string=>{
    if (error instanceof Error && !error.message.includes('Database')) {
        throw new Error(error.message)
      }
      throw new Error(customErrorString);
}