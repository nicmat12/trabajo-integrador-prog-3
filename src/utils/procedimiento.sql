DELIMITER $$

CREATE PROCEDURE sp_obtener_estadisticas(
    OUT total_salones INT,
    OUT total_reservas INT,
    OUT salon_mas_reservado VARCHAR(255)
)
BEGIN
    SELECT COUNT(salon_id) INTO total_salones
    FROM salones
    WHERE activo = 1;

    SELECT COUNT(reserva_id) INTO total_reservas
    FROM reservas
    WHERE activo = 1;

    SELECT s.titulo INTO salon_mas_reservado
    FROM reservas r
    JOIN salones s ON r.salon_id = s.salon_id
    WHERE r.activo = 1
    GROUP BY s.titulo
    ORDER BY COUNT(r.reserva_id) DESC
    LIMIT 1;

END$$
DELIMITER ;