export const notFoundHandler = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  // Mongoose validation errors -> 400 with field messages
  if (err.name === "ValidationError") {
    const errors = Object.fromEntries(
      Object.entries(err.errors).map(([k, v]) => [k, v.message])
    );
    return res.status(400).json({
      success: false,
      message: Object.values(errors)[0] || "Validation failed",
      errors,
    });
  }
  // Duplicate key (unique email)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    return res.status(409).json({
      success: false,
      message: `A student with this ${field} already exists`,
      errors: { [field]: `This ${field} is already registered` },
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
};
