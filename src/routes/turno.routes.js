import { Router } from 'express';
import { check } from 'express-validator';
import TurnoController from '../controllers/turno.controller.js';
import passport from 'passport';
import { validarCampos } from '../middlewares/validarCampos.js';
import { esEmpleado } from '../middlewares/roles.js';

const router = Router();
const turnoController = new TurnoController();

// --- Middlewares de Seguridad ---
const autenticar = passport.authenticate('jwt', { session: false });

// --- Reglas de Validación ---
const validarTurno = [
    check('orden', 'El orden debe ser un número entero').isInt({ min: 1 }),
    check('hora_desde', 'La hora_desde es obligatoria y debe tener formato HH:MM:SS').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/),
    check('hora_hasta', 'La hora_hasta es obligatoria y debe tener formato HH:MM:SS').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/)
];

/**
 * @swagger
 * tags:
 *   name: Turnos
 *   description: Gestión completa de los Turnos disponibles (BREAD).
 * components:
 *   schemas:
 *     TurnoInput:
 *       type: object
 *       required:
 *         - orden
 *         - hora_desde
 *         - hora_hasta
 *       properties:
 *         orden:
 *           type: integer
 *           example: 1
 *         hora_desde:
 *           type: string
 *           format: time
 *           example: "12:00:00"
 *         hora_hasta:
 *           type: string
 *           format: time
 *           example: "14:00:00"
 *
 *     TurnoRespuesta:
 *       type: object
 *       properties:
 *         turno_id:
 *           type: integer
 *           example: 1
 *         orden:
 *           type: integer
 *           example: 1
 *         hora_desde:
 *           type: string
 *           format: time
 *           example: "12:00:00"
 *         hora_hasta:
 *           type: string
 *           format: time
 *           example: "14:00:00"
 *         activo:
 *           type: integer
 *           example: 1
 *         creado:
 *           type: string
 *           format: date-time
 *         modificado:
 *           type: string
 *           format: date-time
 */

// --- BROWSE (GET Todos) ---
/**
 * @swagger
 * /turnos:
 *   get:
 *     summary: (BROWSE) Obtener todos los turnos activos.
 *     tags: [Turnos]
 *     responses:
 *       "200":
 *         description: Lista de turnos obtenida con éxito, ordenada por 'orden'.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: boolean
 *                   example: true
 *                 datos:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/TurnoRespuesta'
 */
router.get('/turnos', turnoController.obtenerTodos);

// --- READ (GET por ID) ---
/**
 * @swagger
 * /turnos/{id}:
 *   get:
 *     summary: (READ) Obtener un turno por su ID.
 *     tags: [Turnos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del turno.
 *     responses:
 *       "200":
 *         description: Datos del turno.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: boolean
 *                   example: true
 *                 datos:
 *                   $ref: '#/components/schemas/TurnoRespuesta'
 *       "404":
 *         description: Turno no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/turnos/:id', turnoController.obtenerPorId);

// --- ADD (POST) ---
/**
 * @swagger
 * /turnos:
 *   post:
 *     summary: (ADD) Crear un nuevo turno.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TurnoInput'
 *     responses:
 *       "201":
 *         description: Turno creado exitosamente.
 *       "400":
 *         description: Datos de entrada inválidos (Error de validación).
 *       "403":
 *         description: Acceso denegado (No tiene el rol adecuado).
 */
router.post(
    '/turnos',
    autenticar,
    esEmpleado,
    validarTurno,
    validarCampos,
    turnoController.crear
);

// --- EDIT (PUT) ---
/**
 * @swagger
 * /turnos/{id}:
 *   put:
 *     summary: (EDIT) Actualizar un turno existente.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del turno a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TurnoInput'
 *     responses:
 *       "200":
 *         description: Turno actualizado correctamente.
 *       "400":
 *         description: Datos de entrada inválidos.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Turno no encontrado.
 */
router.put(
    '/turnos/:id',
    autenticar,
    esEmpleado,
    validarTurno,
    validarCampos,
    turnoController.actualizar
);

// --- DELETE ---
/**
 * @swagger
 * /turnos/{id}:
 *   delete:
 *     summary: (DELETE) Borrado lógico de un turno.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Turnos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del turno a eliminar.
 *     responses:
 *       "204":
 *         description: Turno eliminado exitosamente (No Content).
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Turno no encontrado.
 */
router.delete(
    '/turnos/:id',
    autenticar,
    esEmpleado,
    turnoController.eliminar
);

export default router;