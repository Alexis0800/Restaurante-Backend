/**
 * Request logger middleware using morgan
 */
const morgan = require('morgan');

// Custom token to log response time in ms
morgan.token('response-time-ms', (req, res) => {
  if (!req._startAt) return '-';
  
  const diff = process.hrtime(req._startAt);
  const ms = diff[0] * 1e3 + diff[1] * 1e-6;
  return ms.toFixed(2) + 'ms';
});

// Custom format for logging
const loggerFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time-ms';

// Different formats for different environments
const getLoggerMiddleware = () => {
  if (process.env.NODE_ENV === 'production') {
    return morgan('combined');
  } else {
    return morgan('dev');
  }
};

module.exports = getLoggerMiddleware;