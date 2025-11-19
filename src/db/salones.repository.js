import pool from '../config/database.js';

export default class SalonesRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerTodos() {
        const [result] = await this.pool.query(
            'SELECT * FROM salones WHERE activo = 1'
        );
        return result;
    }

    async obtenerPorId(id) {
        const [rows] = await this.pool.query('SELECT * FROM salones WHERE salon_id = ?', [id]);
        if (rows.length === 0) {
            return null;
        }
        return rows[0];
    }

    async crear(salonData) {
        const { titulo, direccion, latitud, longitud, capacidad, importe } = salonData;
        const sql = 'INSERT INTO salones (titulo, direccion, latitud, longitud, capacidad, importe) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await this.pool.query(sql, [titulo, direccion, latitud, longitud, capacidad, importe]);
        
        return this.obtenerPorId(result.insertId); 
    }

    async actualizar(id, salonData) {
        const { titulo, direccion, latitud, longitud, capacidad, importe } = salonData;
        const sql = 'UPDATE salones SET titulo = ?, direccion = ?, latitud = ?, longitud = ?, capacidad = ?, importe = ? WHERE salon_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [titulo, direccion, latitud, longitud, capacidad, importe, id]);

        if (result.affectedRows === 0) {
            return null;
        }
        return this.obtenerPorId(id);
    }

    async eliminar(id) {
        const sql = 'UPDATE salones SET activo = 0 WHERE salon_id = ?';
        const [result] = await this.pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
}