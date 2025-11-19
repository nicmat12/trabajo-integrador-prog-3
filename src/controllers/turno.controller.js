import TurnoService from '../services/turno.service.js';

export default class TurnoController {

    constructor() {
        this.service = new TurnoService();
    }

    obtenerTodos = async (req, res) => {
        try {
            const turnos = await this.service.obtenerTodos();
            res.status(200).json({
                estado: true,
                datos: turnos
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerPorId = async (req, res) => {
        try {
            const turno = await this.service.obtenerPorId(req.params.id);
            res.status(200).json({
                estado: true,
                datos: turno
            });
        } catch (error) {
            if (error.message.includes('encontrado')) {
                return res.status(404).json({ estado: false, mensaje: error.message });
            }
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    crear = async (req, res) => {
        try {
            const nuevoTurno = await this.service.crear(req.body);
            res.status(201).json({
                estado: true,
                mensaje: 'Turno creado exitosamente',
                datos: nuevoTurno
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    actualizar = async (req, res) => {
        try {
            const turnoActualizado = await this.service.actualizar(req.params.id, req.body);
            res.status(200).json({
                estado: true,
                mensaje: 'Turno actualizado correctamente',
                datos: turnoActualizado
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
}