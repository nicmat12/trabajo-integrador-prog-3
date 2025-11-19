import express from 'express';
import pool from './config/database.js';
import morgan from 'morgan';
import passport from 'passport';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import { estrategiaLocal, estrategiaJwt } from './config/passport.js'

//Rutas
import salonRoutes from './routes/salon.routes.js';
import authRoutes from './routes/auth.routes.js';
import usuariosRoutes from './routes/usuario.routes.js';
import servicioRoutes from './routes/servicio.routes.js';
import turnoRoutes from './routes/turno.routes.js';
import reservaRoutes from './routes/reserva.routes.js';
import reporteRoutes from './routes/reporte.routes.js';

//Rutas para los logs
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reservas = express();
const PORT = 3000;

const logStream = fs.createWriteStream(
    path.join(__dirname, '../access.log'),
    { flags: 'a' }
);

//Middlewares
reservas.use(cors());
reservas.use(express.json());
reservas.use(morgan('dev'));
reservas.use(morgan('combined', { stream: logStream }));

//Configuracion de Passport
reservas.use(passport.initialize());
passport.use('local', estrategiaLocal);
passport.use('jwt', estrategiaJwt);

//Swagger
reservas.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//Enrutamientos
reservas.use('/api', salonRoutes);
reservas.use('/api', authRoutes);
reservas.use('/api', usuariosRoutes);
reservas.use('/api', servicioRoutes);
reservas.use('/api', turnoRoutes);
reservas.use('/api', reservaRoutes);
reservas.use('/api', reporteRoutes);

reservas.listen(PORT, async() => {
    try {
        const connection = await pool.getConnection();
        console.log('Conexión a la base de datos exitosa');
        connection.release();
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
    }
});
