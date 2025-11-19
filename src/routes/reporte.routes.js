import { Router } from 'express';
import ReporteController from '../controllers/reporte.controller.js';
import passport from 'passport';
import { esAdmin } from '../middlewares/roles.js';

const router = Router();
const reporteController = new ReporteController();

// Middlewares de Seguridad
const autenticar = passport.authenticate('jwt', { session: false });

/**
 * @swagger
 * tags:
 *   name: Reportes (Admin)
 *   description: Endpoints exclusivos para Administradores para generar reportes y estadísticas.
 * components:
 *   schemas:
 *     EstadisticasResponse:
 *       type: object
 *       properties:
 *         estado:
 *           type: boolean
 *           example: true
 *         datos:
 *           type: object
 *           properties:
 *             total_salones:
 *               type: integer
 *               example: 5
 *             total_reservas:
 *               type: integer
 *               example: 3
 *             salon_mas_reservado:
 *               type: string
 *               example: "Salón Principal"
 */

// --- Ruta de Estadísticas (Procedimiento Almacenado) ---
/**
 * @swagger
 * /reportes/estadisticas:
 *   get:
 *     summary: (Admin) Obtener estadísticas clave (desde Procedimiento Almacenado).
 *     description: Devuelve estadísticas generadas por un Procedimiento Almacenado. Requiere rol de Administrador.
 *     tags: [Reportes (Admin)]
 *     security:
 *       - bearerAuth: [] # <-- Protegido
 *     responses:
 *       "200":
 *         description: Estadísticas obtenidas exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EstadisticasResponse'
 *       "403":
 *         description: Acceso denegado (No es Admin).
 */
router.get(
    '/reportes/estadisticas',
    autenticar,
    esAdmin,
    reporteController.obtenerEstadisticas
);

// --- Ruta de Reporte PDF ---
/**
 * @swagger
 * /reportes/reservas/pdf:
 *   get:
 *     summary: (Admin) Descargar reporte de reservas en PDF.
 *     description: Genera y devuelve un archivo PDF con el listado de todas las reservas. Requiere rol de Administrador.
 *     tags: [Reportes (Admin)]
 *     security:
 *       - bearerAuth: [] # <-- Protegido
 *     responses:
 *       "200":
 *         description: Archivo PDF generado exitosamente.
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       "403":
 *         description: Acceso denegado (No es Admin).
 */
router.get(
    '/reportes/reservas/pdf',
    autenticar,
    esAdmin,
    reporteController.generarReportePDF
);

// --- Ruta de Reporte CSV ---
/**
 * @swagger
 * /reportes/reservas/csv:
 *   get:
 *     summary: (Admin) Descargar reporte de reservas en CSV.
 *     description: Genera y devuelve un archivo CSV con el listado de todas las reservas. Requiere rol de Administrador.
 *     tags: [Reportes (Admin)]
 *     security:
 *       - bearerAuth: [] # <-- Protegido
 *     responses:
 *       "200":
 *         description: Archivo CSV generado exitosamente.
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *       "403":
 *         description: Acceso denegado (No es Admin).
 */
router.get(
    '/reportes/reservas/csv',
    autenticar,
    esAdmin,
    reporteController.generarReporteCSV
);

export default router;