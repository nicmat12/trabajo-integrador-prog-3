import ReporteService from '../services/reporte.service.js';

export default class ReporteController {

    constructor() {
        this.service = new ReporteService();
    }

    obtenerEstadisticas = async (req, res) => {
        try {
            const stats = await this.service.obtenerEstadisticas();
            res.status(200).json({
                estado: true,
                datos: stats
            });
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    generarReportePDF = async (req, res) => {
        try {
            const pdfBuffer = await this.service.generarReportePDF();

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', 'attachment; filename=reporte-reservas.pdf');

            res.send(pdfBuffer);
            
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }

    generarReporteCSV = async (req, res) => {
        try {
            const rutaArchivo = await this.service.generarReporteCSV();

            res.download(rutaArchivo, 'reporte-reservas.csv', (err) => {
                if (err) {
                    console.error('Error al descargar el archivo CSV:', err);
                }
            });
            
        } catch (error) {
            res.status(500).json({ estado: false, mensaje: error.message });
        }
    }
}