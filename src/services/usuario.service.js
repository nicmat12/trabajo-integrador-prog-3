import UsuariosRepository from '../db/usuarios.repository.js';

export default class UsuarioService {

    constructor() {
        this.repository = new UsuariosRepository();
    }

    async obtenerTodos() {
        return this.repository.obtenerTodos();
    }

    async obtenerPorId(id) {
        const usuario = await this.repository.obtenerPorId(id);
        if (!usuario) {
            throw new Error('Usuario no encontrado.');
        }
        return usuario;
    }

    async actualizar(id, datos, nombreArchivo) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe || !existe.activo) {
            throw new Error('Usuario no encontrado o inactivo.');
        }

        if (nombreArchivo !== undefined) {
            datos.foto = nombreArchivo;
        }
        
        if (datos.contrasenia) {
            delete datos.contrasenia;
        }

        return this.repository.actualizar(id, datos);
    }

    async eliminar(id) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe) {
            throw new Error('Usuario no encontrado.');
        }

        const resultado = await this.repository.eliminar(id);
        if (!resultado) {
            throw new Error('No se pudo eliminar el usuario.');
        }
        return resultado;
    }

    async obtenerClientes() {
        return this.repository.obtenerPorRol(1);
    }
}