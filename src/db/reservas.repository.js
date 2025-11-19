import pool from '../config/database.js';

export default class ReservasRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerTodos() {
        const [rows] = await this.pool.query(`
            SELECT 
                r.reserva_id, r.fecha_reserva, r.tematica, r.foto_cumpleaniero, r.importe_total, r.activo,
                s.titulo AS salon_nombre,
                u.nombre_usuario AS cliente_email,
                t.hora_desde, t.hora_hasta
            FROM reservas r
            JOIN salones s ON r.salon_id = s.salon_id
            JOIN usuarios u ON r.usuario_id = u.usuario_id
            JOIN turnos t ON r.turno_id = t.turno_id
            WHERE r.activo = 1
            ORDER BY r.reserva_id DESC
        `);
        return rows;
    }

    async obtenerPorId(id) {
        const [reservaRows] = await this.pool.query(`
            SELECT 
                r.*,
                s.titulo AS salon_nombre,
                u.nombre AS cliente_nombre, u.apellido AS cliente_apellido, u.nombre_usuario AS cliente_email,
                t.hora_desde, t.hora_hasta
            FROM reservas r
            JOIN salones s ON r.salon_id = s.salon_id
            JOIN usuarios u ON r.usuario_id = u.usuario_id
            JOIN turnos t ON r.turno_id = t.turno_id
            WHERE r.reserva_id = ?
        `, [id]);

        if (reservaRows.length === 0) return null;

        const [serviciosRows] = await this.pool.query(`
            SELECT s.servicio_id, s.descripcion, rs.importe
            FROM reservas_servicios rs
            JOIN servicios s ON rs.servicio_id = s.servicio_id
            WHERE rs.reserva_id = ?
        `, [id]);

        const reserva = reservaRows[0];
        reserva.servicios_contratados = serviciosRows;

        return reserva;
    }

    async obtenerPorUsuarioId(usuarioId) {
        const [rows] = await this.pool.query(`
            SELECT 
                r.reserva_id, r.fecha_reserva, r.importe_total, r.activo,
                s.titulo AS salon_nombre,
                t.hora_desde, t.hora_hasta
            FROM reservas r
            JOIN salones s ON r.salon_id = s.salon_id
            JOIN turnos t ON r.turno_id = t.turno_id
            WHERE r.usuario_id = ? AND r.activo = 1
            ORDER BY r.fecha_reserva DESC
        `, [usuarioId]);
        return rows;
    }

    async actualizar(id, reservaData) {
        const camposPermitidos = ['fecha_reserva', 'salon_id', 'turno_id', 'tematica', 'foto_cumpleaniero'];
        const camposAActualizar = Object.keys(reservaData).filter(campo => camposPermitidos.includes(campo));
        const valoresAActualizar = camposAActualizar.map(campo => reservaData[campo]);

        if (camposAActualizar.length === 0) {
            throw new Error('No se proporcionaron datos válidos para actualizar.');
        }

        const setValores = camposAActualizar.map(campo => `${campo} = ?`).join(', ');
        const parametros = [...valoresAActualizar, id];
        const sql = `UPDATE reservas SET ${setValores} WHERE reserva_id = ? AND activo = 1`;

        const [result] = await this.pool.query(sql, parametros);
        
        if (result.affectedRows === 0) {
            return null;
        }
        
        return this.obtenerPorId(id);
    }

    async eliminar(id) {
        const sql = 'UPDATE reservas SET activo = 0 WHERE reserva_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [id]);
        return result.affectedRows > 0;
    }

    async crearReserva(reservaData, connection) {
        const { fecha_reserva, salon_id, usuario_id, turno_id, tematica, importe_salon, importe_total, foto_cumpleaniero } = reservaData;
        const sql = `
            INSERT INTO reservas (fecha_reserva, salon_id, usuario_id, turno_id, tematica, importe_salon, importe_total, foto_cumpleaniero)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const [result] = await connection.query(sql, [fecha_reserva, salon_id, usuario_id, turno_id, tematica, importe_salon, importe_total, foto_cumpleaniero]);
        return result.insertId;
    }

    async agregarServiciosAReserva(serviciosData, connection) {
        const sql = 'INSERT INTO reservas_servicios (reserva_id, servicio_id, importe) VALUES ?';

        await connection.query(sql, [serviciosData]);
    }

    async obtenerDatosReporte() {
        const [rows] = await this.pool.query(`
            SELECT 
                DATE_FORMAT(r.fecha_reserva, '%d/%m/%Y') AS fecha_reserva,
                s.titulo,
                t.orden,
                u.nombre_usuario AS email_cliente,
                r.importe_total
            FROM reservas r
            JOIN salones s ON r.salon_id = s.salon_id
            JOIN turnos t ON r.turno_id = t.turno_id
            JOIN usuarios u ON r.usuario_id = u.usuario_id
            WHERE r.activo = 1
            ORDER BY r.fecha_reserva ASC
        `);
        return rows;
    }
    
}