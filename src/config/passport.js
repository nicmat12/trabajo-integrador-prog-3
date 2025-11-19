import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import AuthService from '../services/auth.service.js';
import UsuarioService from '../services/usuario.service.js';

const estrategiaLocal = new LocalStrategy({
    usernameField: 'nombre_usuario',
    passwordField: 'contrasenia',
    session: false
},
async (nombre_usuario, contrasenia, done) => {
    try {
        const authService = new AuthService();
        const usuario = await authService.validarCredenciales(nombre_usuario, contrasenia);

        return done(null, usuario, { mensaje: 'Login correcto' });
    } catch (error) {
        return done(error, false);
    }
});

const estrategiaJwt = new JwtStrategy({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET
},
async (jwtPayload, done) => {
    try {
        const usuarioService = new UsuarioService();
        const usuario = await usuarioService.obtenerPorId(jwtPayload.usuario_id);

        if (!usuario) {
            return done(null, false, { mensaje: 'Token inválido, usuario no encontrado.' });
        }
        
        return done(null, usuario);

    } catch (error) {
        return done(error, false);
    }
});

export { estrategiaLocal, estrategiaJwt };