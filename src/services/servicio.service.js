import ServiciosRepository from '../db/servicios.repository.js';

export default class ServicioService {

    constructor() {
        this.repository = new ServiciosRepository();
    }

    async obtenerTodos() {
        return this.repository.obtenerTodos();
    }

    async obtenerPorId(id) {
        const servicio = await this.repository.obtenerPorId(id);
        if (!servicio) {
            throw new Error('Servicio no encontrado.');
        }
        return servicio;
    }

    async crear(servicioData) {
        return this.repository.crear(servicioData);
    }

    async actualizar(id, servicioData) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe) {
            throw new Error('Servicio no encontrado.');
        }
        
        return this.repository.actualizar(id, servicioData);
    }

    async eliminar(id) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe) {
            throw new Error('Servicio no encontrado.');
        }

        const resultado = await this.repository.eliminar(id);
        if (!resultado) {
            throw new Error('No se pudo eliminar el servicio.');
        }
        return resultado;
    }

    async obtenerPorIds(ids, connection = null) {
        return this.repository.obtenerPorIds(ids, connection);
    }
}