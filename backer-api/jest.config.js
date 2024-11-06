/** @type {import('ts-jest').JestConfigWithTsJest} **/
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  transform: {
    "^.+\\.jsx?$": "babel-jest", // Transform JavaScript and JSX files using babel-jest
    "^.+\\.tsx?$": "ts-jest" // If you are using TypeScript, include this line for .ts/.tsx files
  },
};