export const checkApiKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];


  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: "API key missing",
    });
  }


  if (apiKey !== "my-secret-key") {
    return res.status(403).json({
      success: false,
      message: "Invalid API key",
    });
  }


  next();
};