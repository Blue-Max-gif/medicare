class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Copies only the listed fields, so clients cannot set things like "role" or "_id".
function pick(body, fields) {
  const result = {};
  for (const field of fields) {
    if (body && body[field] !== undefined) result[field] = body[field];
  }
  return result;
}

module.exports = { HttpError, pick };
