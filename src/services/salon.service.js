import SalonesRepository from '../db/salones.repository.js';

export default class SalonService {

    constructor() {
        this.repository = new SalonesRepository();
    }

    async obtenerTodos() {
        return this.repository.obtenerTodos();
    }

    async obtenerPorId(id) {
        const salon = await this.repository.obtenerPorId(id);
        if (!salon) {
            throw new Error('Salón no encontrado');
        }
        return salon;
    }

    async crear(salonData) {
        return this.repository.crear(salonData);
    }

    async actualizar(id, salonData) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe || !existe.activo) {
            throw new Error('Salón no encontrado o inactivo');
        }
        
        return this.repository.actualizar(id, salonData);
    }

    async eliminar(id) {
        const resultado = await this.repository.eliminar(id);
        if (!resultado) {
            throw new Error('Salón no encontrado');
        }
        return resultado;
    }
}