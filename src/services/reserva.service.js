import pool from '../config/database.js';
import ReservasRepository from '../db/reservas.repository.js';
import SalonesRepository from '../db/salones.repository.js';
import ServiciosRepository from '../db/servicios.repository.js';
import TurnosRepository from '../db/turnos.repository.js';
import UsuariosRepository from '../db/usuarios.repository.js';
import NotificationService from './notification.service.js';

export default class ReservaService {

    constructor() {
        this.pool = pool;
        this.reservaRepo = new ReservasRepository();
        this.salonRepo = new SalonesRepository();
        this.servicioRepo = new ServiciosRepository();
        this.turnoRepo = new TurnosRepository();
        this.usuarioRepo = new UsuariosRepository();
        this.notificationService = new NotificationService();
    }

    async obtenerTodos() {
        return this.reservaRepo.obtenerTodos();
    }

    async obtenerPorUsuarioId(usuarioId) {
        return this.reservaRepo.obtenerPorUsuarioId(usuarioId);
    }

    async obtenerPorId(id) {
        const reserva = await this.reservaRepo.obtenerPorId(id);
        if (!reserva) {
            throw new Error('Reserva no encontrada.');
        }
        return reserva;
    }

    async actualizar(id, reservaData, nombreArchivo) {
        const existe = await this.reservaRepo.obtenerPorId(id);
        if (!existe) {
            throw new Error('Reserva no encontrada.');
        }

        if (nombreArchivo !== undefined) {
            reservaData.foto_cumpleaniero = nombreArchivo;
        }
        return this.reservaRepo.actualizar(id, reservaData);
    }

    async eliminar(id) {
        const existe = await this.reservaRepo.obtenerPorId(id);
        if (!existe) {
            throw new Error('Reserva no encontrada.');
        }
        return this.reservaRepo.eliminar(id);
    }

    async crear(data, usuarioLogueado, nombreArchivo) {

        const connection = await this.pool.getConnection();

        try {
            await connection.beginTransaction();
            const { fecha_reserva, salon_id, turno_id, tematica } = data;

            let usuarioIdParaReserva;

            if (usuarioLogueado.tipo_usuario === 3) {
                usuarioIdParaReserva = data.usuario_id;
            } else {
                usuarioIdParaReserva = usuarioLogueado.usuario_id;
            }

            const servicios_ids = (data.servicios_ids && data.servicios_ids.length > 0)
                ? data.servicios_ids.split(',').map(id => parseInt(id.trim()))
                : [];

            const salon = await this.salonRepo.obtenerPorId(salon_id);
            if (!salon) throw new Error('Salón no válido.');
            const importeSalon = parseFloat(salon.importe);

            let importeServicios = 0;
            let serviciosParaRepo = [];

            if (servicios_ids && servicios_ids.length > 0) {
                const serviciosRows = await this.servicioRepo.obtenerPorIds(
                    servicios_ids,
                    connection
                );

                if (serviciosRows.length !== servicios_ids.length) {
                    throw new Error('Uno o más servicios no son válidos o están inactivos.');
                }

                importeServicios = serviciosRows.reduce((acc, s) => acc + parseFloat(s.importe), 0);
                serviciosParaRepo = serviciosRows.map(s => [
                    null,
                    s.servicio_id,
                    parseFloat(s.importe)
                ]);
            }

            const importeTotal = importeSalon + importeServicios;

            const reservaData = {
                fecha_reserva, salon_id,
                usuario_id: usuarioIdParaReserva,
                turno_id,
                tematica,
                importe_salon: importeSalon,
                importe_total: importeTotal,
                foto_cumpleaniero: nombreArchivo
            };

            const newReservaId = await this.reservaRepo.crearReserva(reservaData, connection);

            if (serviciosParaRepo.length > 0) {
                const serviciosDataParaRepo = serviciosParaRepo.map(s => [newReservaId, s[1], s[2]]);
                await this.reservaRepo.agregarServiciosAReserva(serviciosDataParaRepo, connection);
            }

            await connection.commit();

            try {
                const usuario = await this.usuarioRepo.obtenerPorId(usuarioId);
                const turno = await this.turnoRepo.obtenerPorId(data.turno_id);

                const datosParaEmail = {
                    nombre_cliente: `${usuario.nombre} ${usuario.apellido}`,
                    cliente_email: usuario.nombre_usuario,
                    id_reserva: newReservaId,
                    fecha: new Date(data.fecha_reserva).toLocaleDateString('es-AR'),
                    salon: salon.titulo,
                    turno: `${turno.hora_desde} a ${turno.hora_hasta} hs`,
                    importe_total: importeTotal
                };

                await this.notificationService.notificarNuevaReserva(datosParaEmail);

            } catch (emailError) {
                console.error("Error al preparar/enviar emails (la reserva SÍ se creó):", emailError);
            }

            return this.reservaRepo.obtenerPorId(newReservaId);

        } catch (error) {
            await connection.rollback();
            console.error("Error en la transacción de reserva:", error.message);
            throw error;

        } finally {
            connection.release();
        }
    }
}