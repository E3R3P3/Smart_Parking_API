// middleware/auth.js

/**
 * Middleware para requerir un rol específico.
 * @param {string} requiredRole - El rol que se requiere ('admin' o 'user').
 */
function requireRole (requiredRole) {
  return (req, res, next) => {
    // 1. Verificar si el usuario está logueado
    if (!req.session || !req.session.isLoggedIn) {
    // No logueado. Redirigir al login.
      return res.redirect('/login')
    }

    // 2. Verificar si el rol de la sesión coincide con el rol requerido
    if (req.session.userRole !== requiredRole) {
    // El rol no coincide. Acceso Denegado (403 Forbidden).
      console.log(`Acceso denegado a ${req.session.userRole} en ${req.path}`)
      return res.status(403).render('401', {
        message: 'Acceso denegado. Permiso insuficiente.'
      })
    }

    // 3. El rol es correcto. Continuar con la ruta.
    next()
  }
}

// Middleware de utilidad: Requerir estar logueado (sin importar el rol)
function requireLogin (req, res, next) {
  if (!req.session || !req.session.isLoggedIn) {
    return res.redirect('/login')
  }
  next()
}

module.exports = {
  requireRole,
  requireLogin
}// middleware/auth.js
