import swaggerJsdoc from "swagger-jsdoc";

const options = {
  // the basic definitions directly
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Workout Tracker API",
      version: "1.0.0",
    },
  },
  // swagger-jsdoc to pull endpoints straight from your clean YAML file!
  apis: ["./docs/*.yaml"], 
};

export const swaggerSpec = swaggerJsdoc(options);

