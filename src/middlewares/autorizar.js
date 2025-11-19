export default function autorizar(perfilesAutorizados = []) {

    return (req, res, next) => {
        const usuario = req.user;

        if (!usuario || !perfilesAutorizados.includes(usuario.tipo_usuario)) {
            
            return res.status(403).json({
                estado: false,
                mensaje: "Acceso denegado. No tienes los permisos necesarios."
            });
        }

        next();
    }
}