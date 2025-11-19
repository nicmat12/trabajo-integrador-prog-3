import { Router } from 'express';
import { check } from 'express-validator';
import AuthController from '../controllers/auth.controller.js';
import { validarCampos } from '../middlewares/validarCampos.js';
import { upload } from '../config/multer.js';

const router = Router();
const authController = new AuthController();

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Endpoints para el registro y login de usuarios.
 *
 * components:
 *   schemas:
 *     Login:
 *       type: object
 *       required:
 *         - nombre_usuario
 *         - contrasenia
 *       properties:
 *         nombre_usuario:
 *           type: string
 *           example: "admin@correo.com"
 *         contrasenia:
 *           type: string
 *           format: password
 *           example: "admin123"
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         estado:
 *           type: boolean
 *           example: true
 *         mensaje:
 *           type: string
 *           example: "Login exitoso"
 *         datos:
 *           type: object
 *           properties:
 *             token:
 *               type: string
 *
 *     UsuarioSinPass:
 *       type: object
 *       properties:
 *         usuario_id:
 *           type: integer
 *           example: 1
 *         nombre:
 *           type: string
 *           example: "Nuevo"
 *         apellido:
 *           type: string
 *           example: "Usuario"
 *         nombre_usuario:
 *           type: string
 *           example: "nuevo@correo.com"
 *         tipo_usuario:
 *           type: integer
 *           example: 1
 *         foto:
 *           type: string
 *           example: "17123456-foto.jpg"
 *
 *     RegistroResponse:
 *       type: object
 *       properties:
 *         estado:
 *           type: boolean
 *           example: true
 *         mensaje:
 *           type: string
 *           example: "Usuario registrado exitosamente"
 *         datos:
 *           $ref: '#/components/schemas/UsuarioSinPass'
 */


// --- Ruta de Registro ---
/**
 * @swagger
 /**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario (con foto).
 *     tags:
 *       - Autenticación
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - nombre_usuario
 *               - contrasenia
 *               - tipo_usuario
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Nuevo"
 *               apellido:
 *                 type: string
 *                 example: "Usuario"
 *               nombre_usuario:
 *                 type: string
 *                 example: "nuevo@correo.com"
 *               contrasenia:
 *                 type: string
 *                 format: password
 *                 example: "password123"
 *               tipo_usuario:
 *                 type: integer
 *                 example: 1
 *                 description: "1: Cliente, 2: Empleado, 3: Admin"
 *               foto:
 *                 type: string
 *                 format: binary
 *                 description: Foto de perfil del usuario (opcional).
 *
 *     responses:
 *       "201":
 *         description: Usuario creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegistroResponse'
 *
 *       "400":
 *         description: Error de validación o el usuario ya existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.post('/auth/register', 
    upload.single('foto'),
    [
        check('nombre_usuario', 'El email es obligatorio').isEmail(),
        check('contrasenia', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
        validarCampos
    ],    
    authController.register
);

// --- Ruta de Login ---
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión y obtener un token JWT.
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       "200":
 *         description: Login exitoso, devuelve el token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       "401":
 *         description: Credenciales incorrectas o usuario no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.post('/auth/login', authController.login);

export default router;