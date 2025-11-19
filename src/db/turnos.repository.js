import pool from '../config/database.js';

export default class TurnosRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerTodos() {
        const [rows] = await this.pool.query('SELECT * FROM turnos WHERE activo = 1 ORDER BY orden ASC');
        return rows;
    }

    async obtenerPorId(id) {
        const [rows] = await this.pool.query('SELECT * FROM turnos WHERE turno_id = ?', [id]);
        return rows.length > 0 ? rows[0] : null;
    }

    async crear(turnoData) {
        const { orden, hora_desde, hora_hasta } = turnoData;
        const sql = 'INSERT INTO turnos (orden, hora_desde, hora_hasta) VALUES (?, ?, ?)';
        const [result] = await this.pool.query(sql, [orden, hora_desde, hora_hasta]);
        
        return this.obtenerPorId(result.insertId);
    }

    async actualizar(id, turnoData) {
        const { orden, hora_desde, hora_hasta } = turnoData;
        const sql = 'UPDATE turnos SET orden = ?, hora_desde = ?, hora_hasta = ? WHERE turno_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [orden, hora_desde, hora_hasta, id]);

        if (result.affectedRows === 0) {
            return null;
        }
        return this.obtenerPorId(id);
    }

    async eliminar(id) {
        const sql = 'UPDATE turnos SET activo = 0 WHERE turno_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
}