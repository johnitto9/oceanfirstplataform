const jwt = require('jsonwebtoken');

const TOKEN_NAME = 'opv_session';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const requireAuth = (req, res, next) => {
  const token = req.cookies[TOKEN_NAME];
  if (!token) {
    return res.status(401).json({ message: 'No autenticado' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Sesión inválida' });
  }
};

const setAuthCookie = (res, payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie(TOKEN_NAME, token, cookieOptions);
};

const clearAuthCookie = (res) => {
  res.clearCookie(TOKEN_NAME, cookieOptions);
};

module.exports = {
  TOKEN_NAME,
  cookieOptions,
  requireAuth,
  setAuthCookie,
  clearAuthCookie,
};
