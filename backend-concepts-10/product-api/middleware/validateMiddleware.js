const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    // Check whether the req.validated exists or not
    req.validated = req.validated || {};

    // Value of result.data is saved into req.validated.body
    req.validated[source] = result.data;

    next();
  };
};

module.exports = validate;