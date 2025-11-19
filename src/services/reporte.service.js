import ReportesRepository from '../db/reportes.repository.js';
import ReservasRepository from '../db/reservas.repository.js';
import { createObjectCsvWriter } from 'csv-writer';
import puppeteer from "puppeteer";
import handlebars from 'handlebars';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class ReporteService {

    constructor() {
        this.repository = new ReportesRepository();
        this.reservasRepo = new ReservasRepository();
    }

    async obtenerEstadisticas() {
        return this.repository.obtenerEstadisticas();
    }

    async generarReporteCSV() {
        try {
            const datosReporte = await this.reservasRepo.obtenerDatosReporte();

            const rutaBase = path.resolve(__dirname, '../../reportes');
            if (!fs.existsSync(rutaBase)) {
                fs.mkdirSync(rutaBase);
            }
            const rutaCSV = path.join(rutaBase, 'reservas.csv');

            const csvWriter = createObjectCsvWriter({
                path: rutaCSV,
                header: [
                    {id: 'fecha_reserva', title: 'Fecha Reserva'},
                    {id: 'titulo', title: 'Salón'},
                    {id: 'orden', title: 'Turno (Orden)'},
                    {id: 'email_cliente', title: 'Email Cliente'},
                    {id: 'importe_total', title: 'Importe Total'}
                ]
            });
            
            await csvWriter.writeRecords(datosReporte);
            return rutaCSV;

        } catch (error) {
            console.log(`Error generando csv ${error}`);
            throw error;
        }
    }

    async generarReportePDF() {
        try {
            const datosReporte = await this.reservasRepo.obtenerDatosReporte();

            const plantillaPath = path.join(__dirname, '../handlebars/reporte-reservas.hbs');
            const plantillaHtml = fs.readFileSync(plantillaPath, 'utf8');
            const template = handlebars.compile(plantillaHtml);
            const htmlFinal = template({ reservas: datosReporte });

            const browser = await puppeteer.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });

            const page = await browser.newPage();
            await page.setContent(htmlFinal, { waitUntil: 'networkidle0' });

            const buffer = await page.pdf({
                format: 'A4',
                printBackground: true,
                margin: { top: '30px', bottom: '30px', left: '30px', right: '30px' }
            });

            await browser.close();

            return buffer;

        } catch (error) {
            console.error('Error generando el PDF:', error);
            throw error;
        }
    }
}