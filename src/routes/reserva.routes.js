import { Router } from 'express';
import { check } from 'express-validator';
import ReservaController from '../controllers/reserva.controller.js';
import passport from 'passport';
import { validarCampos } from '../middlewares/validarCampos.js';
import { upload } from '../config/multer.js';
import { esLogueado, esClienteOAdmin, esEmpleado, esAdmin } from '../middlewares/roles.js';

const router = Router();
const reservaController = new ReservaController();

// --- Middlewares de Seguridad ---
const autenticar = passport.authenticate('jwt', { session: false });

// --- Reglas de Validación ---
const validarReserva = [
    check('fecha_reserva', 'La fecha de reserva es obligatoria').isISO8601(),
    check('salon_id', 'El ID del salón es obligatorio y debe ser un número').isInt({ min: 1 }),
    check('turno_id', 'El ID del turno es obligatorio y debe ser un número').isInt({ min: 1 }),
    check('tematica', 'La temática es opcional pero debe ser texto').optional().isString().trim(),
    check('servicios_ids')
        .optional()
        .isString()
        .matches(/^(\d+(,\d+)*)?$/)
        .withMessage('servicios_ids debe ser un string de IDs separados por comas (ej: "1,3")'),
    check('usuario_id').custom((value, { req }) => {
                
        // Si es Admin
        if (req.user.tipo_usuario === 3) {
            if (!value || isNaN(value) || value <= 0) {
                throw new Error('El campo usuario_id (del cliente) es obligatorio para el Administrador.');
            }
        }
        
        return true;
    })
];

/**
 * @swagger
 * tags:
 *   name: Reservas
 *   description: Endpoints para la creación y gestión de Reservas.
 * components:
 *   schemas:
 *     # Schema de Reserva (Respuesta Completa)
 *     ReservaFullResponse:
 *       type: object
 *       properties:
 *         reserva_id: { type: integer }
 *         fecha_reserva: { type: string, format: date }
 *         salon_id: { type: integer }
 *         usuario_id: { type: integer }
 *         turno_id: { type: integer }
 *         tematica: { type: string }
 *         importe_salon: { type: number, format: float }
 *         importe_total: { type: number, format: float }
 *         foto_cumpleaniero: { type: string }
 *         salon_nombre: { type: string }
 *         cliente_email: { type: string }
 *         hora_desde: { type: string, format: time }
 *         hora_hasta: { type: string, format: time }
 *         servicios_contratados:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               servicio_id: { type: integer }
 *               descripcion: { type: string }
 *               importe: { type: number, format: float }
 *
 *     # Schema de Reserva (Respuesta Cliente)
 *     ReservaClienteResponse:
 *       type: object
 *       properties:
 *         reserva_id: { type: integer }
 *         fecha_reserva: { type: string, format: date }
 *         importe_total: { type: number, format: float }
 *         salon_nombre: { type: string }
 *         hora_desde: { type: string, format: time }
 *         hora_hasta: { type: string, format: time }
 */

// --- ADD (Cliente) ---
/**
 * @swagger
 * /reservas:
 *   post:
 *     summary: "(ADD) Crear una nueva reserva (con foto)."
 *     description: |
 *       Crea una nueva reserva.
 *       - **Cliente (Rol 1):** Reserva para sí mismo. El campo `usuario_id` es ignorado.
 *       - **Administrador (Rol 3):** Reserva para un cliente. El campo `usuario_id` es **OBLIGATORIO**.
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [fecha_reserva, salon_id, turno_id]
 *             properties:
 *               fecha_reserva: { type: string, format: date, example: "2025-12-25" }
 *               salon_id: { type: integer, example: 1 }
 *               turno_id: { type: integer, example: 2 }
 *               tematica: { type: string, example: "Fiesta de Avengers" }
 *               servicios_ids: { type: string, example: "1,3", description: "IDs de servicios (string separado por comas)." }
 *               usuario_id: { type: integer, example: 5, description: "ID del cliente (Obligatorio si eres Admin)." }
 *               foto_cumpleaniero: { type: string, format: binary, description: "Foto del cumpleañero (opcional)." }
 *     responses:
 *       "201":
 *         description: Reserva creada exitosamente.
 *       "400":
 *         description: Datos inválidos.
 *       "403":
 *         description: Acceso denegado (ej. rol Empleado).
 */



router.post(
    '/reservas',
    autenticar,
    esClienteOAdmin,
    upload.single('foto_cumpleaniero'),
    validarReserva,
    validarCampos,
    reservaController.crear
);

// --- BROWSE (Cliente) ---
/**
 * @swagger
 * /reservas/mis-reservas:
 *   get:
 *     summary: "(BROWSE) Obtener 'MIS' reservas (Clientes, Empleados, Admins)."
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: Lista de las reservas del cliente.
 *       "401":
 *         description: No autenticado.
 */

router.get(
    '/reservas/mis-reservas',
    autenticar,
    esLogueado,
    reservaController.obtenerMisReservas
);

// --- BROWSE (Empleado/Admin) ---
/**
 * @swagger
 * /reservas:
 *   get:
 *     summary: "(BROWSE) Obtener 'TODAS' las reservas (Empleado/Admin)."
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: Lista de todas las reservas.
 *       "403":
 *         description: Acceso denegado.
 */

router.get(
    '/reservas',
    autenticar,
    esEmpleado,
    reservaController.obtenerTodos
);

// --- READ (Empleado/Admin) ---
/**
 * @swagger
 * /reservas/{id}:
 *   get:
 *     summary: "(READ) Obtener el detalle de una reserva por ID (Empleado/Admin)."
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       "200":
 *         description: Detalle completo de la reserva.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Reserva no encontrada.
 */

router.get(
    '/reservas/:id',
    autenticar,
    esEmpleado,
    reservaController.obtenerPorId
);

// --- EDIT (Admin) ---
/**
 * @swagger
 * /reservas/{id}:
 *   put:
 *     summary: "(EDIT) Actualizar una reserva (con foto) (Solo Admin)."
 *     description: Requiere rol de Administrador (3).
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico de la reserva.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               fecha_reserva: { type: string, format: date }
 *               salon_id: { type: integer }
 *               turno_id: { type: integer }
 *               tematica: { type: string }
 *               servicios_ids: { type: string, example: "1,2", description: "IDs de servicios (string separado por comas)." }
 *               foto_cumpleaniero: { type: string, format: binary, description: "Nueva foto (opcional)." }
 *     responses:
 *       "200":
 *         description: Reserva actualizada.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Reserva no encontrada.
 */

router.put(
    '/reservas/:id',
    autenticar,
    esAdmin,
    upload.single('foto_cumpleaniero'),
    validarReserva,
    validarCampos,
    reservaController.actualizar
);

// --- DELETE (Admin) ---
/**
 * @swagger
 * /reservas/{id}:
 *   delete:
 *     summary: "(DELETE) Borrado lógico de una reserva (Solo Admin)."
 *     tags:
 *       - Reservas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       "204":
 *         description: Reserva eliminada (No Content).
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Reserva no encontrada.
 */

router.delete(
    '/reservas/:id',
    autenticar,
    esAdmin,
    reservaController.eliminar
);

export default router;