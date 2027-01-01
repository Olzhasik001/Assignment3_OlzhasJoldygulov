const sendError = require('../utils/sendError');
const ExternalApiError = require('../utils/ExternalApiError');

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'Invalid JSON in request body');
  }
  console.error(req.id, err);
  if (err instanceof ExternalApiError) return sendError(res, err.status, err.message);
  sendError(res, 500, 'Internal server error', { requestId: req.id });
}

module.exports = errorHandler;
