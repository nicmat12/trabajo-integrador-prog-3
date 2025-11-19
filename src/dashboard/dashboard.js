// --- ¡¡IMPORTANTE!! ---
// Pega aquí el token JWT de un usuario ADMINISTRADOR
const JWT_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c3VhcmlvX2lkIjo5LCJub21icmVfdXN1YXJpbyI6ImFkbWluLm51ZXZvQGNvcnJlby5jb20iLCJ0aXBvX3VzdWFyaW8iOjMsImlhdCI6MTc2MjU0MTI2OCwiZXhwIjoxNzYyNTQ0ODY4fQ.LxgIrmnJAvyvOTzbh4yFJXIk6O9sAF3zP7jjwafOtXc';
// ----------------------

const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const elTotalSalones = document.getElementById('total-salones');
const elTotalReservas = document.getElementById('total-reservas');
const elSalonTop = document.getElementById('salon-top');
const elErrorBox = document.getElementById('error-box');
const elErrorMsj = document.getElementById('error-mensaje');

// Función para mostrar errores
function mostrarError(mensaje) {
    elErrorMsj.textContent = mensaje;
    elErrorBox.classList.remove('hidden');
}

// Función principal para cargar las estadísticas
async function cargarEstadisticas() {
    
    if (JWT_TOKEN === 'TOKEN') {
        mostrarError('Debes añadir un token JWT válido en el archivo dashboard.js');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/reportes/estadisticas`, {
            method: 'GET',
            headers: {
                // Así nos autenticamos con la API
                'Authorization': `Bearer ${JWT_TOKEN}`
            }
        });

        // Manejar errores de la API (ej. 403 Forbidden si el token es incorrecto)
        if (!response.ok) {
            const errorInfo = await response.json();
            throw new Error(errorInfo.mensaje || 'Error al obtener los datos');
        }

        const data = await response.json();

        // Actualizar el HTML con los datos
        elTotalSalones.textContent = data.datos.total_salones;
        elTotalReservas.textContent = data.datos.total_reservas;
        elSalonTop.textContent = data.datos.salon_mas_reservado || 'N/A';

    } catch (error) {
        console.error('Error:', error);
        mostrarError(error.message);
    }
}

// Espera a que el HTML esté cargado para ejecutar la función
document.addEventListener('DOMContentLoaded', cargarEstadisticas);