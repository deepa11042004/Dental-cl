const swaggerJsdoc = require("swagger-jsdoc");
const env = require("./env");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Dental Clinic CRM API",
      version: "1.0.0",
      description: "API documentation for Dental Clinic CRM Backend",
      contact: {
        name: "Dental Clinic Support",
        email: "support@dentalclinic.com"
      }
    },
    servers: [
      {
        url: `http://localhost:${env.port || 5000}`,
        description: "Development Server"
      },
      {
        url: env.apiUrl || "https://api.dentalclinic.com",
        description: "Production Server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
