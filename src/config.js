const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  env: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  logLevel: process.env.LOG_LEVEL || "info",
};

if (config.isProduction && !process.env.PORT) {
  console.warn("Warning: PORT not set, defaulting to 3000");
}

module.exports = config;
