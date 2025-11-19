import { Router } from 'express';
import { check } from 'express-validator';
import SalonController from '../controllers/salon.controller.js';
import passport from 'passport';
import { validarCampos } from '../middlewares/validarCampos.js';
import { esEmpleado } from '../middlewares/roles.js';


const router = Router();
const salonController = new SalonController();

// --- Middlewares de Seguridad ---
const autenticar = passport.authenticate('jwt', { session: false });


// --- Reglas de Validación ---
const validarSalon = [
    check('titulo', 'El título es obligatorio').notEmpty().trim(),
    check('direccion', 'La dirección es obligatoria').notEmpty().trim(),
    check('capacidad', 'La capacidad debe ser un número entero positivo').isInt({ min: 1 }),
    check('importe', 'El importe debe ser un número positivo').isFloat({ min: 0 })
];

/**
 * @swagger
 * tags:
 *   - name: Salones
 *     description: Gestión completa de los Salones (BREAD).
 *
 * components:
 *   schemas:
 *     SalonInput:
 *       type: object
 *       required:
 *         - titulo
 *         - direccion
 *         - capacidad
 *         - importe
 *       properties:
 *         titulo:
 *           type: string
 *           example: "Salón Principal"
 *         direccion:
 *           type: string
 *           example: "Av. Siempre Viva 123"
 *         latitud:
 *           type: number
 *           format: float
 *           example: -31.4135
 *         longitud:
 *           type: number
 *           format: float
 *           example: -64.181
 *         capacidad:
 *           type: integer
 *           example: 100
 *         importe:
 *           type: number
 *           format: float
 *           example: 150000.50
 *
 *     SalonRespuesta:
 *       type: object
 *       properties:
 *         salon_id:
 *           type: integer
 *           example: 1
 *         titulo:
 *           type: string
 *           example: "Salón Principal"
 *         direccion:
 *           type: string
 *           example: "Av. Siempre Viva 123"
 *         latitud:
 *           type: number
 *           format: float
 *           example: -31.4135
 *         longitud:
 *           type: number
 *           format: float
 *           example: -64.181
 *         capacidad:
 *           type: integer
 *           example: 100
 *         importe:
 *           type: number
 *           format: float
 *           example: 150000.50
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

/**
 * @swagger
 * /salones:
 *   get:
 *     summary: (BROWSE) Obtener todos los salones activos.
 *     tags: [Salones]
 *     responses:
 *       "200":
 *         description: Lista de salones obtenida con éxito.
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
 *                     $ref: '#/components/schemas/SalonRespuesta'
 */
router.get('/salones', salonController.obtenerTodos);

// --- READ (GET por ID) ---
/**
 * @swagger
 * /salones/{id}:
 *   get:
 *     summary: (READ) Obtener un salón por su ID.
 *     tags: [Salones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del salón.
 *     responses:
 *       "200":
 *         description: Datos del salón.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: boolean
 *                   example: true
 *                 datos:
 *                   $ref: '#/components/schemas/SalonRespuesta'
 *       "404":
 *         description: Salón no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/salones/:id', salonController.obtenerPorId);

// --- ADD (POST) ---
/**
 * @swagger
 * /salones:
 *   post:
 *     summary: (ADD) Crear un nuevo salón.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SalonInput'
 *     responses:
 *       "201":
 *         description: Salón creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 estado:
 *                   type: boolean
 *                   example: true
 *                 mensaje:
 *                   type: string
 *                   example: "Salón creado exitosamente"
 *                 datos:
 *                   $ref: '#/components/schemas/SalonRespuesta'
 *       "400":
 *         description: Datos de entrada inválidos (Error de validación).
 *       "403":
 *         description: Acceso denegado (No tiene el rol adecuado).
 */
router.post(
    '/salones',
    autenticar,
    esEmpleado,
    validarSalon,
    validarCampos,
    salonController.crear
);

// --- EDIT (PUT) ---
/**
 * @swagger
 * /salones/{id}:
 *   put:
 *     summary: (EDIT) Actualizar un salón existente.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del salón a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SalonInput'
 *     responses:
 *       "200":
 *         description: Salón actualizado correctamente.
 *       "400":
 *         description: Datos de entrada inválidos.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Salón no encontrado.
 */
router.put(
    '/salones/:id',
    autenticar,
    esEmpleado,
    validarSalon,
    validarCampos,
    salonController.actualizar
);

// --- DELETE ---
/**
 * @swagger
 * /salones/{id}:
 *   delete:
 *     summary: (DELETE) Borrado lógico de un salón.
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags: [Salones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID numérico del salón a eliminar.
 *     responses:
 *       "204":
 *         description: Salón eliminado exitosamente (No Content).
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Salón no encontrado.
 */
router.delete(
    '/salones/:id',
    autenticar,
    esEmpleado,
    salonController.eliminar
);

export default router;