const { SERVER_PROTOTYPE, SERVER_HOST, SERVER_BASE_PATH, SERVER_STAGE, SERVER_PORT, SWAGGER_DOCS_ENDPOINTS } = require('./ENV_CONFIG');
const documentationRoutes = require('./swaggerApiRoutes');

require('dotenv').config();


const servers = () => {
  return [
    {  // test
      url: `${SERVER_PROTOTYPE}://${SERVER_HOST}:${SERVER_PORT}${SERVER_BASE_PATH}`,
      description: `${SERVER_STAGE} server`,
    }
  ]
}



const swaggerDocOptions = (apiRoutes) => {
  return {
    swaggerDefinition: {
      openapi: '3.0.0',
      info: {
        title:
          apiRoutes === SWAGGER_DOCS_ENDPOINTS.task
            ? 'Task System API Documentation' : 'Internal Services API Documentation',
        version: '1.0.0',
        description:
          apiRoutes === SWAGGER_DOCS_ENDPOINTS.task
            ? 'Task System APIs – Manage tasks, assign, track, and prioritize tasks.'
            : 'Internal Services APIs – Manage internal services, users, roles, and permissions.',
          },
      servers: servers(),
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'Your authentication token',
          },
        },
      },
      security: [{ bearerAuth: [] }],
    },
    apis: documentationRoutes(apiRoutes),
  };
};

module.exports = swaggerDocOptions;



