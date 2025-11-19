import pool from '../config/database.js';

export default class ServiciosRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerTodos() {
        const [rows] = await this.pool.query('SELECT * FROM servicios WHERE activo = 1');
        return rows;
    }

    async obtenerPorId(id) {
        const [rows] = await this.pool.query('SELECT * FROM servicios WHERE servicio_id = ?', [id]);
        return rows.length > 0 ? rows[0] : null;
    }

    async crear(servicioData) {
        const { descripcion, importe } = servicioData;
        const sql = 'INSERT INTO servicios (descripcion, importe) VALUES (?, ?)';
        const [result] = await this.pool.query(sql, [descripcion, importe]);
        
        return this.obtenerPorId(result.insertId);
    }

    async actualizar(id, servicioData) {
        const { descripcion, importe } = servicioData;
        const sql = 'UPDATE servicios SET descripcion = ?, importe = ? WHERE servicio_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [descripcion, importe, id]);

        if (result.affectedRows === 0) {
            return null;
        }
        return this.obtenerPorId(id);
    }

    async eliminar(id) {
        const sql = 'UPDATE servicios SET activo = 0 WHERE servicio_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [id]);
        return result.affectedRows > 0;
    }

    async obtenerPorIds(ids, connection) {
        const queryInterface = connection || this.pool;

        const [rows] = await queryInterface.query(
            'SELECT servicio_id, descripcion, importe FROM servicios WHERE servicio_id IN (?) AND activo = 1',
            [ids]
        );
        return rows;
    }
}