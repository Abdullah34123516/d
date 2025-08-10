// src/swagger.js
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
      definition: {
            openapi: '3.0.0',
            info: {
                  title: 'My Express API',
                  version: '1.0.0',
                  description: 'API documentation for my Node.js + Express + MongoDB backend',
            },
            servers: [
                  {
                        url: 'http://localhost:5050/api/v1',
                  },
            ],
      },
      // Note capitalized folder names and subfolders
      apis: ['./src/Routes/**/*.js','./src/swagger.components.js'],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
