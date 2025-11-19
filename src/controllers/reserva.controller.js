import ReservaService from '../services/reserva.service.js';

export default class ReservaController {

    constructor() {
        this.service = new ReservaService();
    }

    obtenerTodos = async (req, res) => {
        try {
            const reservas = await this.service.obtenerTodos();
            res.status(200).json({
                estado: true,
                datos: reservas
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerMisReservas = async (req, res) => {
        try {
            const usuarioId = req.user.usuario_id;
            const reservas = await this.service.obtenerPorUsuarioId(usuarioId);
            res.status(200).json({
                estado: true,
                datos: reservas
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerPorId = async (req, res) => {
        try {
            const reserva = await this.service.obtenerPorId(req.params.id);
            res.status(200).json({
                estado: true,
                datos: reserva
            });
        } catch (error) {
            if (error.message.includes('encontrada')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    crear = async (req, res) => {
        try {
            const usuarioLogueado = req.user;
            const nombreArchivo = req.file ? req.file.filename : null;
            const nuevaReserva = await this.service.crear(req.body, usuarioLogueado, nombreArchivo);
            res.status(201).json({
                estado: true,
                mensaje: 'Reserva creada exitosamente',
                datos: nuevaReserva
            });
        } catch (error) {
            if (error.message.includes('no válido') || error.message.includes('inactivos')) {
                return res.status(400).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: 'Error interno al crear la reserva' });
        }
    }

    actualizar = async (req, res) => {
        try {
            const nombreArchivo = req.file ? req.file.filename : undefined;
            
            const reservaActualizada = await this.service.actualizar(
                req.params.id, 
                req.body, 
                nombreArchivo
            );
            
            res.status(200).json({
                estado: true,
                mensaje: 'Reserva actualizada correctamente',
                datos: reservaActualizada
            });
        } catch (error) {
            if (error.message.includes('encontrada')) {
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
            if (error.message.includes('encontrada')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }
}