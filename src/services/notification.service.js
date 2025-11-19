import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import handlebars from 'handlebars';
import transporter from '../config/mailer.js';
import { fileURLToPath } from 'url';
import UsuariosRepository from '../db/usuarios.repository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const plantillaClienteSrc = fs.readFileSync(path.join(__dirname, '../handlebars/plantilla_cliente.hbs'), 'utf-8');
const plantillaAdminSrc = fs.readFileSync(path.join(__dirname, '../handlebars/plantilla_admin.hbs'), 'utf-8');
const plantillaCliente = handlebars.compile(plantillaClienteSrc);
const plantillaAdmin = handlebars.compile(plantillaAdminSrc);

export default class NotificationService {

    constructor() {
        this.usuarioRepo = new UsuariosRepository();
    }

    async notificarNuevaReserva(datos) {
        
        try {
            const htmlCliente = plantillaCliente(datos);
            const infoCliente = await transporter.sendMail({
                from: '"Reservas Cumpleaños" <no-reply@reservas.com>',
                to: datos.cliente_email,
                subject: '🎉 ¡Tu reserva ha sido confirmada!',
                html: htmlCliente,
            });
            console.log("Correo de cliente enviado: %s", nodemailer.getTestMessageUrl(infoCliente));
        } catch (error) {
            console.error("Error al enviar email al cliente:", error);
        }

        try {
            const administradores = await this.usuarioRepo.obtenerPorRol(3);

            if (administradores.length === 0) {
                console.warn("No se encontraron administradores para notificar.");
                return;
            }

            const listaEmailsAdmin = administradores.map(admin => admin.nombre_usuario).join(', ');

            const htmlAdmin = plantillaAdmin(datos);
            const infoAdmin = await transporter.sendMail({
                from: '"Sistema de Reservas" <sistema@reservas.com>',
                to: listaEmailsAdmin,
                subject: `Nueva Reserva Registrada - ID #${datos.id_reserva}`,
                html: htmlAdmin,
            });
            console.log("Correo de admin(s) enviado: %s", nodemailer.getTestMessageUrl(infoAdmin));

        } catch (error) {
            console.error("Error al enviar email al admin:", error);
        }
    }
}