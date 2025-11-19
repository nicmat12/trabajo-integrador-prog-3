import UsuarioService from '../services/usuario.service.js';

export default class UsuarioController {

    constructor() {
        this.service = new UsuarioService();
    }

    obtenerTodos = async (req, res) => {
        try {
            const usuarios = await this.service.obtenerTodos();
            res.status(200).json({
                estado: true,
                datos: usuarios
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerPorId = async (req, res) => {
        try {
            const usuario = await this.service.obtenerPorId(req.params.id);
            res.status(200).json({
                estado: true,
                datos: usuario
            });
        } catch (error) {
            if (error.message.includes('encontrado')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    actualizar = async (req, res) => {
        try {
            const nombreArchivo = req.file ? req.file.filename : undefined;
            const usuarioActualizado = await this.service.actualizar(
                req.params.id, 
                req.body, 
                nombreArchivo
            );

            res.status(200).json({
                estado: true,
                mensaje: 'Usuario actualizado correctamente',
                datos: usuarioActualizado
            });
        } catch (error) {
            if (error.message.includes('encontrado')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    eliminar = async (req, res) => {
        try {
            await this.service.eliminar(req.params.id);
            res.status(204).send();
        } catch (error) {
            if (error.message.includes('encontrado')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerClientes = async (req, res) => {
        try {
            const clientes = await this.service.obtenerClientes();
            res.status(200).json({
                estado: true,
                datos: clientes
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }
}