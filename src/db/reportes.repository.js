import pool from '../config/database.js';

export default class ReportesRepository {

    constructor() {
        this.pool = pool;
    }

    async obtenerEstadisticas() {
        
        const sql = "CALL sp_obtener_estadisticas(@total_salones, @total_reservas, @salon_mas_reservado); SELECT @total_salones, @total_reservas, @salon_mas_reservado;";
        
        const [results] = await this.pool.query(sql);
        const estadisticas = results[1][0];
        
        return {
            total_salones: estadisticas['@total_salones'],
            total_reservas: estadisticas['@total_reservas'],
            salon_mas_reservado: estadisticas['@salon_mas_reservado']
        };
    }
}