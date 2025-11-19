import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'API de Reservas de Salones (PROGIII)',
        version: '1.0.0',
        description: 'Documentación de la API Reservas.',
    },
    servers: [
        {
            url: `http://localhost:${process.env.PORT || 3000}/api`,
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Token JWT obtenido desde el endpoint de Login (/auth/login)'
            }
        },

        schemas: {
            Error: {
                type: 'object',
                properties: {
                    estado: { type: 'boolean', example: false },
                    mensaje: { type: 'string' }
                }
            }
        }
    }
};

const options = {
    definition: swaggerDefinition,
    apis: ['./src/routes/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;