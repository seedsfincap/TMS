// config.js

require('dotenv').config();


let swaggerDocsEndpoints = Object.fromEntries(
    process.env.SWAGGER_DOCS_ENDPOINTS.split(",").map((item) => item.split(":"))
);

const requiredEnv = [
  'DATABASE_NAME',
  'DATABASE_USER',
  'DATABASE_PASSWORD',
  'DATABASE_HOST',
  'DATABASE_DIALECT',
  'DATABASE_PORT'
];

// Collect missing variables
const missingEnv = requiredEnv.filter(key => !process.env[key]);

if (missingEnv.length) {
  throw new Error(
    `Missing required environment variables: ${missingEnv.join(', ')}`
  );
}

module.exports = {
  SERVER_PORT: process.env.SERVER_PORT || 4000,
  SERVER_PROTOTYPE: process.env.SERVER_PROTOTYPE || 'http',
  SERVER_HOST: process.env.SERVER_HOST || 'localhost',
  SERVER_BASE_PATH: process.env.SERVER_BASE_PATH,
  SERVER_STAGE: process.env.SERVER_STAGE,
  DATABASE_NAME: process.env.DATABASE_NAME,
  DATABASE_USER: process.env.DATABASE_USER,
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD,
  DATABASE_HOST: process.env.DATABASE_HOST,
  DATABASE_DIALECT: process.env.DATABASE_DIALECT,
  DATABASE_PORT: process.env.DATABASE_PORT,
  REQUEST_TIME_IN_MS: process.env.REQUEST_TIME_IN_MS,
  REQUEST_RATE_LIMIT: process.env.REQUEST_RATE_LIMIT,
  SWAGGER_DOCS_ENDPOINTS: swaggerDocsEndpoints
};
