import UsuariosRepository from '../db/usuarios.repository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default class AuthService {

    constructor() {
        this.repository = new UsuariosRepository();
    }

    async register(userData, nombreArchivo) {
        const existe = await this.repository.obtenerPorNombreUsuario(userData.nombre_usuario);
        if (existe) {
            throw new Error('El nombre de usuario (email) ya está registrado.');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.contrasenia, salt);

        const newUser = {
            ...userData,
            contrasenia: hashedPassword,
            foto: nombreArchivo
        };

        return this.repository.crear(newUser);
    }

    async validarCredenciales(nombre_usuario, contrasenia) {
        const user = await this.repository.obtenerPorNombreUsuario(nombre_usuario);
        if (!user || !user.activo) {
            throw new Error('Credenciales incorrectas.');
        }

        const esValida = await bcrypt.compare(contrasenia, user.contrasenia);

        if (!esValida) {
            throw new Error('Credenciales incorrectas.');
        }

        const { contrasenia: _, ...usuarioSinContrasenia } = user;
        return usuarioSinContrasenia;
    }

    generarToken(usuario) {
        const payload = {
            usuario_id: usuario.usuario_id,
            nombre_usuario: usuario.nombre_usuario,
            tipo_usuario: usuario.tipo_usuario
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
        return { token };

    }
}