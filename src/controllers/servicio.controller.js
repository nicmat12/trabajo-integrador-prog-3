import ServicioService from '../services/servicio.service.js';

export default class ServicioController {

    constructor() {
        this.service = new ServicioService();
    }

    obtenerTodos = async (req, res) => {
        try {
            const servicios = await this.service.obtenerTodos();
            res.status(200).json({
                estado: true,
                datos: servicios
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    obtenerPorId = async (req, res) => {
        try {
            const servicio = await this.service.obtenerPorId(req.params.id);
            res.status(200).json({
                estado: true,
                datos: servicio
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
            const nuevoServicio = await this.service.crear(req.body);
            res.status(201).json({
                estado: true,
                mensaje: 'Servicio creado exitosamente',
                datos: nuevoServicio
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    actualizar = async (req, res) => {
        try {
            const servicioActualizado = await this.service.actualizar(req.params.id, req.body);
            res.status(200).json({
                estado: true,
                mensaje: 'Servicio actualizado correctamente',
                datos: servicioActualizado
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