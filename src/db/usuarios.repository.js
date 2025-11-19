import pool from '../config/database.js';

export default class UsuariosRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerPorNombreUsuario(nombre_usuario) {
        const [rows] = await this.pool.query(
            'SELECT * FROM usuarios WHERE nombre_usuario = ?', 
            [nombre_usuario]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    async crear(userData) {
        const { nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, foto } = userData;
        const sql = 'INSERT INTO usuarios (nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, foto) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await this.pool.query(sql, [nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, foto]);
        
        return this.obtenerPorId(result.insertId);
    }

    async obtenerTodos() {
        const [rows] = await this.pool.query(
            'SELECT usuario_id, nombre, apellido, nombre_usuario, tipo_usuario, celular, foto, activo FROM usuarios WHERE activo = 1'
        );
        return rows;
    }

    async obtenerPorId(id) {
        const [rows] = await this.pool.query(
            'SELECT usuario_id, nombre, apellido, nombre_usuario, tipo_usuario, celular, foto, activo FROM usuarios WHERE usuario_id = ?', 
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    async actualizar(id, datos) {
        const camposPermitidos = ['nombre', 'apellido', 'nombre_usuario', 'tipo_usuario', 'celular', 'foto', 'activo'];
        
        const camposAActualizar = Object.keys(datos).filter(campo => camposPermitidos.includes(campo));
        const valoresAActualizar = camposAActualizar.map(campo => datos[campo]);

        if (camposAActualizar.length === 0) {
            throw new Error('No se proporcionaron datos válidos para actualizar.');
        }

        const setValores = camposAActualizar.map(campo => `${campo} = ?`).join(', ');
        const parametros = [...valoresAActualizar, id];
        const sql = `UPDATE usuarios SET ${setValores} WHERE usuario_id = ? AND activo = 1`;
        
        const [result] = await this.pool.query(sql, parametros);

        if (result.affectedRows === 0) {
            return null;
        }
        return this.obtenerPorId(id);
    }

    async eliminar(id) {
        const sql = 'UPDATE usuarios SET activo = 0 WHERE usuario_id = ? AND activo = 1';
        const [result] = await this.pool.query(sql, [id]);
        return result.affectedRows > 0;
    }

    async obtenerPorRol(tipo_usuario_id) {
        const [rows] = await this.pool.query(
            'SELECT nombre, apellido, nombre_usuario FROM usuarios WHERE tipo_usuario = ? AND activo = 1',
            [tipo_usuario_id]
        );
        return rows;
    }

}