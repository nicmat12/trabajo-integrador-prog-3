import SalonService from '../services/salon.service.js';

export default class SalonController {

    constructor() {
        this.service = new SalonService();
    }

    obtenerTodos = async (req, res) => {
        try {
            const salones = await this.service.obtenerTodos();
            res.status(200).json({
                estado: true,
                datos: salones
            });
        } catch (error) {
            res.status(500).json({
                estado: false,
                mensaje: error.message || 'Error en el servidor'
            });
        }
    }

    obtenerPorId = async (req, res) => {
        try {
            const salon = await this.service.obtenerPorId(req.params.id);
            res.status(200).json({
                estado: true,
                datos: salon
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
            const nuevoSalon = await this.service.crear(req.body);
            res.status(201).json({
                estado: true,
                mensaje: 'Salón creado exitosamente',
                datos: nuevoSalon
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    actualizar = async (req, res) => {
        try {
            const salonActualizado = await this.service.actualizar(req.params.id, req.body);
            res.status(200).json({
                estado: true,
                mensaje: 'Salón actualizado correctamente',
                datos: salonActualizado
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