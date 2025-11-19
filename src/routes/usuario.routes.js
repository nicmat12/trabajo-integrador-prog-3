import { Router } from 'express';
import UsuarioController from '../controllers/usuario.controller.js';
import passport from 'passport';
import { check } from 'express-validator';
import { validarCampos } from '../middlewares/validarCampos.js';
import { upload } from '../config/multer.js';
import { esAdmin, esEmpleado } from '../middlewares/roles.js';

const router = Router();
const usuarioController = new UsuarioController();


// --- Middlewares de Seguridad ---
const autenticar = passport.authenticate('jwt', { session: false });

// --- Reglas de Validación ---
const validarActualizacionUsuario = [
    check('nombre', 'El nombre debe ser un texto').optional().isString().trim(),
    check('apellido', 'El apellido debe ser un texto').optional().isString().trim(),
    check('nombre_usuario', 'El email debe ser válido').optional().isEmail(),
    check('tipo_usuario', 'El tipo de usuario debe ser un número (1, 2, o 3)').optional().isInt({ min: 1, max: 3 }),
    check('celular', 'El celular debe ser un texto').optional().isString().trim(),
    check('activo', 'Activo debe ser 0 o 1').optional().isInt({ min: 0, max: 1 })
];


/**
 * @swagger
 * tags:
 *   name: Usuarios (Gestión)
 *   description: Gestión BREAD de Usuarios. Requiere rol de Admin o Empleado.
 * components:
 *   schemas:
 *     UsuarioInputPut:
 *       type: object
 *       description: Campos opcionales para actualizar un usuario.
 *       properties:
 *         nombre:
 *           type: string
 *           example: "Nombre Editado"
 *         apellido:
 *           type: string
 *           example: "Apellido Editado"
 *         nombre_usuario:
 *           type: string
 *           example: "editado@correo.com"
 *         tipo_usuario:
 *           type: integer
 *           example: 1
 *         celular:
 *           type: string
 *           example: "3454123456"
 *         activo:
 *           type: integer
 *           example: 1
 *           description: "0 o 1"
 */

// --- BROWSE (Empleados) ---
/**
 * @swagger
 * /usuarios/clientes:
 *   get:
 *     summary: "(BROWSE) Obtener lista de todos los Clientes."
 *     description: Requiere rol de Empleado (2) o Administrador (3).
 *     tags:
 *       - Usuarios (Gestión)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: Lista de usuarios con rol 1 (Cliente).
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
 *                     $ref: '#/components/schemas/UsuarioSinPass'
 *       "403":
 *         description: Acceso denegado.
 */

router.get('/usuarios/clientes', 
    autenticar, 
    esEmpleado,
    usuarioController.obtenerClientes
);

// --- BROWSE (Admin) ---
/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: "(BROWSE) Obtener lista de TODOS los usuarios."
 *     description: Requiere rol de Administrador (3).
 *     tags:
 *       - Usuarios (Gestión)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: Lista de todos los usuarios (Clientes, Empleados, Admins).
 *       "403":
 *         description: Acceso denegado.
 */

router.get('/usuarios', 
    autenticar, 
    esAdmin,
    usuarioController.obtenerTodos
);

// --- READ (Admin) ---
/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: "(READ) Obtener un usuario por su ID."
 *     description: Requiere rol de Administrador (3).
 *     tags:
 *       - Usuarios (Gestión)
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
 *         description: Datos del usuario.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Usuario no encontrado.
 */

router.get('/usuarios/:id', autenticar, esAdmin, usuarioController.obtenerPorId);

// --- EDIT (Admin) ---
/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: "(EDIT) Actualizar un usuario existente (con foto)."
 *     description: Requiere rol de Administrador (3). Permite actualizar datos de texto y/o la foto de perfil.
 *     tags:
 *       - Usuarios (Gestión)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del usuario a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               nombre_usuario:
 *                 type: string
 *               tipo_usuario:
 *                 type: integer
 *               celular:
 *                 type: string
 *               activo:
 *                 type: integer
 *               foto:
 *                 type: string
 *                 format: binary
 *                 description: Nueva foto de perfil (opcional).
 *     responses:
 *       "200":
 *         description: Usuario actualizado correctamente.
 *       "400":
 *         description: Datos de entrada inválidos.
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Usuario no encontrado.
 */


router.put(
    '/usuarios/:id',
    autenticar,
    esAdmin,
    upload.single('foto'),
    validarActualizacionUsuario,
    validarCampos,
    usuarioController.actualizar
);

// --- DELETE (Admin) ---
/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: "(DELETE) Borrado lógico de un usuario."
 *     description: Requiere rol de Administrador (3).
 *     tags:
 *       - Usuarios (Gestión)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del usuario a eliminar.
 *     responses:
 *       "204":
 *         description: Usuario eliminado exitosamente (No Content).
 *       "403":
 *         description: Acceso denegado.
 *       "404":
 *         description: Usuario no encontrado.
 */

router.delete('/usuarios/:id', autenticar, esAdmin, usuarioController.eliminar);

export default router;