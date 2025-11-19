const DATABASE = require("./config/DATABASE");
const { SERVER_PORT, SERVER_BASE_PATH, SWAGGER_DOCS_ENDPOINTS } = require("./config/ENV_CONFIG");
const app = require("./src/routes/routes");
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const { successResponse, errorResponse } = require("./src/utils/responseHandler");
const swaggerDocOptions = require("./config/swaggerOptions");
const { StatusCodes } = require('http-status-codes');

const swaggerLOSDocs = swaggerJsdoc(swaggerDocOptions(SWAGGER_DOCS_ENDPOINTS.task));

// Correct usage of swaggerUi
app.use(
  `${SERVER_BASE_PATH}/${SWAGGER_DOCS_ENDPOINTS.task}`,
  swaggerUi.serve,
  swaggerUi.setup(swaggerLOSDocs)
);

// Health-check route
app.get("/health-check", async (req, res) => {
  try {
    let dbStatus = "ok";
    try {
      await DATABASE.authenticate();
    } catch (dbError) {
      dbStatus = "error";
      console.error("Database health check failed:", dbError);
    }

    let data = {
      server: { port: SERVER_PORT },
      database: { status: dbStatus },
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
    };

    return successResponse(res, "Server is healthy", data);
  } catch (error) {
    console.error("Health check failed:", error);
    return errorResponse(
      res,
      "Health check failed",
      error.message,
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
});


// Start server
async function startServer() {
  try {
    await DATABASE.safeSync();
    console.log("Database synced successfully.");
    // await seedTaskStatus(); // Uncomment if seeding

    app.listen(SERVER_PORT, () => {
      console.log(`Server running on port ${SERVER_PORT}`);
      console.log(`Swagger UI available at http://localhost:${SERVER_PORT}${SERVER_BASE_PATH}/${SWAGGER_DOCS_ENDPOINTS.task}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
