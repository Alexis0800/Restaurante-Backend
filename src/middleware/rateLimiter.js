/**
 * Rate limiting middleware
 */
const rateLimit = require('express-rate-limit');

// Rate limiting configuration
const createRateLimiter = (windowMs = 15 * 60 * 1000, max = 100, message = 'Demasiadas solicitudes') => {
  return rateLimit({
    windowMs: windowMs, // 15 minutes by default
    max: max, // Limit each IP to 100 requests per windowMs
    message: {
      success: false,
      message: message
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  });
};

// Auth specific rate limiter (stricter)
const authLimiter = createRateLimiter(
  15 * 60 * 1000, // 15 minutes
  5, // 5 attempts
  'Demasiados intentos de login. Intente nuevamente en 15 minutos.'
);

// General API rate limiter
const apiLimiter = createRateLimiter(
  15 * 60 * 1000, // 15 minutes
  100, // 100 requests
  'Demasiadas solicitudes desde esta IP. Intente nuevamente más tarde.'
);

module.exports = {
  authLimiter,
  apiLimiter,
  createRateLimiter
};