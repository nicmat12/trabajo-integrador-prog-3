import passport from 'passport';
import AuthService from '../services/auth.service.js';

export default class AuthController {

    constructor() {
        this.service = new AuthService();
    }

    register = async (req, res) => {
        try {
            const nombreArchivo = req.file ? req.file.filename : null;
            const nuevoUsuario = await this.service.register(req.body, nombreArchivo);
            res.status(201).json({
                estado: true,
                mensaje: 'Usuario registrado exitosamente',
                datos: nuevoUsuario
            });
        } catch (error) {
            if (error.message.includes('registrado')) {
                return res.status(400).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: 'Error interno del servidor' });
        }
    }

    login = (req, res, next) => {
        passport.authenticate('local', { session: false }, (error, usuario, info) => {
            if (error) {
                return res.status(401).json({ estado: false, mensaje: error.message });
            }

            if (!usuario) {
                return res.status(401).json({ estado: false, mensaje: "Credenciales incorrectas." });
            }

            req.login(usuario, { session: false }, (errLogin) => {
                if (errLogin) {
                    return next(errLogin);
                }

                const tokenData = this.service.generarToken(usuario);

                return res.json({
                    estado: true,
                    mensaje: "Login exitoso",
                    datos: tokenData
                });
            });

        })(req, res, next);
    }
}