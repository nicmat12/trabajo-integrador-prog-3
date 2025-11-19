import TurnosRepository from '../db/turnos.repository.js';

export default class TurnoService {

    constructor() {
        this.repository = new TurnosRepository();
    }

    async obtenerTodos() {
        return this.repository.obtenerTodos();
    }

    async obtenerPorId(id) {
        const turno = await this.repository.obtenerPorId(id);
        if (!turno) {
            throw new Error('Turno no encontrado.');
        }
        return turno;
    }

    async crear(turnoData) {
        return this.repository.crear(turnoData);
    }

    async actualizar(id, turnoData) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe) {
            throw new Error('Turno no encontrado.');
        }
        
        return this.repository.actualizar(id, turnoData);
    }

    async eliminar(id) {
        const existe = await this.repository.obtenerPorId(id);
        if (!existe) {
            throw new Error('Turno no encontrado.');
        }

        const resultado = await this.repository.eliminar(id);
        if (!resultado) {
            throw new Error('No se pudo eliminar el turno.');
        }
        return resultado;
    }
}