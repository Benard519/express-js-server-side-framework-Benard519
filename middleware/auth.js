// middleware/auth.js
function auth(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (apiKey === '12345') {
    next(); // Authorized
  } else {
    res.status(403).json({ message: 'Forbidden: Invalid API key' });
  }
}

module.exports = auth;
