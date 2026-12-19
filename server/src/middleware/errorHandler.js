export function notFoundHandler(_req, res) {
  res.status(404).json({ message: "Route not found." });
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || (error.name === "ValidationError" || error.name === "CastError" ? 400 : 500);
  const message = status === 500 ? "An unexpected server error occurred." : error.message;
  const response = { message };

  if (error.name === "ValidationError") {
    response.errors = Object.values(error.errors).map(({ message: validationMessage }) => validationMessage);
  }

  res.status(status).json(response);
}
