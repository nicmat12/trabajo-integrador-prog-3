import autorizar from './autorizar.js';

// Roles: 1=Cliente, 2=Empleado, 3=Administrador

export const esLogueado = autorizar([1, 2, 3]);

export const esCliente = autorizar([1, 2, 3]);

export const esEmpleado = autorizar([2, 3]);

export const esAdmin = autorizar([3]);

export const esClienteOAdmin = autorizar([1, 3]);