const jwt = require('jsonwebtoken');

exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Acceso denegado, token no proporcionado' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Token inválido o expirado' });
    req.user = decoded; // { id, Rol }
    next();
  });
};

exports.authorizeAdmin = (req, res, next) => {
  if (req.user.Rol !== 'Admin') {
    return res.status(403).json({ message: 'Acceso denegado, se requiere rol de Administrador' });
  }
  next();
};

exports.authorizeClient = (req, res, next) => {
  if (req.user.Rol !== 'Cliente' && req.user.Rol !== 'Admin') {
    return res.status(403).json({ message: 'Acceso denegado, se requiere rol de Cliente' });
  }
  next();
};
