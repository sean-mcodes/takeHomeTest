function validate(schema) {
  return (req, res, next) => {
    try {
      // validate both body and query params if needed
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      return res.status(400).json({ error: err.errors || 'Invalid request' });
    }
  };
}

module.exports = validate;