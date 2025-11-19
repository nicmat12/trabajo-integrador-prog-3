CREATE DATABASE IF NOT EXISTS reservas;
USE reservas;

CREATE TABLE IF NOT EXISTS usuarios (
  usuario_id INT(11) NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  apellido VARCHAR(50) NOT NULL,
  nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
  contrasenia VARCHAR(255) NOT NULL,
  tipo_usuario TINYINT(4) NOT NULL,
  celular VARCHAR(20) DEFAULT NULL,
  foto VARCHAR(255) DEFAULT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(usuario_id)
);

INSERT INTO usuarios (nombre, apellido, nombre_usuario, contrasenia, tipo_usuario, celular, foto, activo, creado, modificado) VALUES
('Alberto', 'López', 'alblop@correo.com', 'cf584badd07d42dcb8506f8bae32aa96', 3, NULL, NULL, 1, '2025-08-19 21:37:51', '2025-08-19 21:37:51'),
('Pamela', 'Gómez', 'pamgom@correo.com', '709ee61c97fc261d35aa2295e109b3fb', 3, NULL, NULL, 1, '2025-08-19 21:39:45', '2025-08-19 21:39:45'),
('Esteban', 'Ciro', 'estcir@correo.com', 'da6541938e9afdcd420d1ccfc7cac2c7', 3, NULL, NULL, 1, '2025-08-19 21:41:50', '2025-08-19 21:41:50'),
('Oscar', 'Ramirez', 'oscram@correo.com', '0ac879e8785ea5b3da6ff1333d8b0cf2', 1, NULL, NULL, 1, '2025-08-19 21:41:50', '2025-08-19 21:41:50'),
('Claudia', 'Juárez', 'clajua@correo.com', '4f9dbdcf9259db3fa6a3f6164dd285de', 1, NULL, NULL, 1, '2025-08-19 21:41:50', '2025-08-19 21:41:50'),
('William', 'Corbalán', 'wilcor@correo.com', 'f68087e72fbdf81b4174fec3676c1790', 2, NULL, NULL, 1, '2025-08-19 21:41:50', '2025-08-19 21:41:50'),
('Anahí', 'Flores', 'anaflo@correo.com', 'd4e767c916b51b8cc5c909f5435119b1', 2, NULL, NULL, 1, '2025-08-19 21:41:50', '2025-08-19 21:41:50');

CREATE TABLE IF NOT EXISTS salones (
  salon_id INT(11) NOT NULL AUTO_INCREMENT,
  titulo VARCHAR(255) NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  latitud DECIMAL(10,8) DEFAULT NULL,
  longitud DECIMAL(11,8) DEFAULT NULL,
  capacidad INT(11) DEFAULT NULL,
  importe DECIMAL(10,2) NOT NULL,
  activo TINYINT(1) DEFAULT 1,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(salon_id)
);

INSERT INTO salones (titulo, direccion, latitud, longitud, capacidad, importe, activo, creado, modificado) VALUES
('Principal', 'San Lorenzo 1000', NULL, NULL, 200, 95000.00, 1, '2025-08-19 21:51:22', '2025-08-19 21:51:22'),
('Secundario', 'San Lorenzo 1000', NULL, NULL, 70, 7000.00, 1, '2025-08-19 21:51:22', '2025-08-19 21:51:22'),
('Cancha Fútbol 5', 'Alberdi 300', NULL, NULL, 50, 150000.00, 1, '2025-08-19 21:51:22', '2025-08-19 21:51:22'),
('Maquina de Jugar', 'Peru 50', NULL, NULL, 100, 95000.00, 1, '2025-08-19 21:51:22', '2025-08-19 21:51:22'),
('Trampolín Play', 'Belgrano 100', NULL, NULL, 70, 200000.00, 1, '2025-08-19 21:51:22', '2025-08-19 21:51:22');

CREATE TABLE IF NOT EXISTS servicios (
  servicio_id INT(11) NOT NULL AUTO_INCREMENT,
  descripcion VARCHAR(255) NOT NULL,
  importe DECIMAL(10,2) NOT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(servicio_id)
);

INSERT INTO servicios (descripcion, importe, activo, creado, modificado) VALUES
('Sonido', 15000.00, 1, '2025-08-19 21:47:55', '2025-08-19 21:47:55'),
('Mesa dulce', 25000.00, 1, '2025-08-19 21:47:55', '2025-08-19 21:47:55'),
('Tarjetas de invitación', 5000.00, 1, '2025-08-19 21:47:55', '2025-08-19 21:47:55'),
('Mozos', 15000.00, 1, '2025-08-19 21:47:55', '2025-08-19 21:47:55'),
('Sala de video juegos', 15000.00, 1, '2025-08-19 21:47:55', '2025-08-19 21:47:55'),
('Mago', 25000.00, 1, '2025-08-20 21:31:00', '2025-08-20 21:31:00'),
('Cabezones', 80000.00, 1, '2025-08-20 21:31:00', '2025-08-20 21:31:00'),
('Maquillaje infantil', 1000.00, 1, '2025-08-20 21:31:00', '2025-08-20 21:31:00');

CREATE TABLE IF NOT EXISTS turnos (
  turno_id INT(11) NOT NULL AUTO_INCREMENT,
  orden INT(11) NOT NULL,
  hora_desde TIME NOT NULL,
  hora_hasta TIME NOT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(turno_id)
);

INSERT INTO turnos (orden, hora_desde, hora_hasta, activo, creado, modificado) VALUES
(1, '12:00:00', '14:00:00', 1, '2025-08-19 21:44:19', '2025-08-19 21:44:19'),
(2, '15:00:00', '17:00:00', 1, '2025-08-19 21:46:08', '2025-08-19 21:46:08'),
(3, '18:00:00', '20:00:00', 1, '2025-08-19 21:46:08', '2025-08-19 21:46:08');

CREATE TABLE IF NOT EXISTS reservas (
  reserva_id INT(11) NOT NULL AUTO_INCREMENT,
  fecha_reserva DATE NOT NULL,
  salon_id INT(11) NOT NULL,
  usuario_id INT(11) NOT NULL,
  turno_id INT(11) NOT NULL,
  foto_cumpleaniero VARCHAR(255) DEFAULT NULL,
  tematica VARCHAR(255) DEFAULT NULL,
  importe_salon DECIMAL(10,2) DEFAULT NULL,
  importe_total DECIMAL(10,2) DEFAULT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(reserva_id),
  FOREIGN KEY(salon_id) REFERENCES salones(salon_id),
  FOREIGN KEY(usuario_id) REFERENCES usuarios(usuario_id),
  FOREIGN KEY(turno_id) REFERENCES turnos(turno_id)
);

INSERT INTO reservas (fecha_reserva, salon_id, usuario_id, turno_id, foto_cumpleaniero, tematica, importe_salon, importe_total, activo, creado, modificado) VALUES
('2025-10-08', 1, 1, 1, NULL, 'Plim plim', NULL, 200000.00, 1, '2025-08-19 22:02:33', '2025-08-19 22:02:33'),
('2025-10-08', 2, 1, 1, NULL, 'Messi', NULL, 100000.00, 1, '2025-08-19 22:03:45', '2025-08-19 22:03:45'),
('2025-10-08', 2, 2, 1, NULL, 'Palermo', NULL, 500000.00, 1, '2025-08-19 22:03:45', '2025-08-19 22:03:45');

CREATE TABLE IF NOT EXISTS reservas_servicios (
  reserva_servicio_id INT(11) NOT NULL AUTO_INCREMENT,
  reserva_id INT(11) NOT NULL,
  servicio_id INT(11) NOT NULL,
  importe DECIMAL(10,2) NOT NULL,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, -- creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- modificado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(reserva_servicio_id),
  FOREIGN KEY(reserva_id) REFERENCES reservas(reserva_id),
  FOREIGN KEY(servicio_id) REFERENCES servicios(servicio_id)
);

INSERT INTO reservas_servicios (reserva_id, servicio_id, importe, creado, modificado) VALUES
(1, 1, 50000.00, '2025-08-19 22:07:31', '2025-08-19 22:07:31'),
(1, 2, 50000.00, '2025-08-19 22:07:31', '2025-08-19 22:07:31'),
(1, 3, 50000.00, '2025-08-19 22:07:31', '2025-08-19 22:07:31'),
(1, 4, 50000.00, '2025-08-19 22:07:31', '2025-08-19 22:07:31'),
(2, 1, 50000.00, '2025-08-19 22:08:08', '2025-08-19 22:08:08'),
(2, 2, 50000.00, '2025-08-19 22:08:08', '2025-08-19 22:08:08'),
(3, 1, 100000.00, '2025-08-19 22:09:17', '2025-08-19 22:09:17'),
(3, 2, 100000.00, '2025-08-19 22:09:17', '2025-08-19 22:09:17'),
(3, 3, 100000.00, '2025-08-19 22:09:17', '2025-08-19 22:09:17'),
(3, 4, 200000.00, '2025-08-19 22:09:17', '2025-08-19 22:09:17');
