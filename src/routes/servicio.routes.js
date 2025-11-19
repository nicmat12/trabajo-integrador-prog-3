import { Router } from 'express';
import { check } from 'express-validator';
import ServicioController from '../controllers/servicio.controller.js';
import passport from 'passport';
import { validarCampos } from '../middlewares/validarCampos.js';
import { esEmpleado } from '../middlewares/roles.js';

const router = Router();
const servicioController = new ServicioController();

// --- Middlewares de Seguridad ---
const autenticar = passport.authenticate('jwt', { session: false });

// --- Reglas de Validación ---
const validarServicio = [
    check('descripcion', 'La descripción es obligatoria').notEmpty().trim(),
    check('importe', 'El importe debe ser un número positivo').isFloat({ min: 0 })
];

/**
 * @swagger
 * tags:
 *   name: Servicios
 *   description: Gestión completa de los Servicios adicionales (BREAD).
 * components:
 *   schemas:
 *     ServicioInput:
 *       type: object
 *       required:
 *         - descripcion
 *         - importe
 *       properties:
 *         descripcion:
 *           type: string
 *           example: "Servicio de Catering Premium"
 *         importe:
 *           type: number
 *           format: float
 *           example: 50000
 *     ServicioRespuesta:
 *       type: object
 *       properties:
 *         servicio_id:
 *           type: integer
 *           example: 1
 *         descripcion:
 *           type: string
 *           example: "Servicio de Catering Premium"
 *         importe:
 *           type: number
 *           format: float
 *           example: 50000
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
 * /servicios:
 *   get:
 *     summary: (BROWSE) Obtener todos los servicios activos.
 *     tags: [Servicios]
 *     responses:
 *       "200":
 *         description: Lista de servicios obtenida con éxito.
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
 *                     $ref: '#/components/schemas/ServicioRespuesta'
 */
router.get('/servicios', servicioController.obtenerTodos);

// --- READ (GET por ID) ---
/**
 * @swagger
 * /servicios/{id}:
 *   get:
 *     summary: (READ) Obtener un servicio por su ID.
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del servicio.
 *     responses:
 *       "200":
 *         description: Datos del servicio.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: boolean
 *                   example: true
 *                 datos:
 *                   $ref: '#/components/schemas/ServicioRespuesta'
 *       "404":
 *         description: Servicio no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/servicios/:id', servicioController.obtenerPorId);

// --- ADD (POST) ---
/**
 * @swagger
 * /servicios:
 *   post:
 *     summary: (ADD) Crear un nuevo servicio.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       "201":
 *         description: Servicio creado exitosamente.
 *       "400":
 *         description: Datos de entrada inválidos (Error de validación).
 *       "403":
 *         description: Acceso denegado (No tiene el rol adecuado).
 */
router.post(
    '/servicios',
    autenticar,
    esEmpleado,
    validarServicio,
    validarCampos,
    servicioController.crear
);

// --- EDIT (PUT) ---
/**
 * @swagger
 * /servicios/{id}:
 *   put:
 *     summary: (EDIT) Actualizar un servicio existente.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del servicio a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       "200":
 *         description: Servicio actualizado correctamente.
 *       "400":
 *         description: Datos de entrada inválidos.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Servicio no encontrado.
 */
router.put(
    '/servicios/:id',
    autenticar,
    esEmpleado,
    validarServicio,
    validarCampos,
    servicioController.actualizar
);

// --- DELETE ---
/**
 * @swagger
 * /servicios/{id}:
 *   delete:
 *     summary: (DELETE) Borrado lógico de un servicio.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del servicio a eliminar.
 *     responses:
 *       "204":
 *         description: Servicio eliminado exitosamente (No Content).
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Servicio no encontrado.
 */
router.delete(
    '/servicios/:id',
    autenticar,
    esEmpleado,
    servicioController.eliminar
);

export default router;