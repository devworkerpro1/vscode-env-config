function loadConfig() {
  console.log("--- Loading Application Configuration ---");

  const requiredVars = ["APP_ENV", "DB_HOST", "DB_PORT", "API_SECRET"];
  const config = {};
  let missingVars = false;

  requiredVars.forEach((varName) => {
    const value = process.env[varName];

    if (!value) {
      console.error(`❌ MIssing required environment variable: ${varName}`);
      missingVars = true;
    } else {
      config[varName] = value;
    }
  });

  if (missingVars) {
    console.error("Application failed to start due to missing configuration.");
    process.exit(1);
  }

  console.log("Configuration loaded successfully!");

  //   mask the secret for safe logging practice
  const safeConfig = { ...config };
  safeConfig.API_SECRET = "********";

  console.log("Active Config:", safeConfig);

  if (config.APP_ENV === "production") {
    console.log("Running in PRODUCTION mode. Using local database.");
  }
}

loadConfig();
