// Status Portal v2 configuration
// CampusPulse, 2026

module.exports = {
  port: process.env.PORT || 3000,
  dbFile: process.env.DB_FILE || "portal.db",
  uploadDir: "uploads",

  // Session cookie settings
  sessionSecret: process.env.SESSION_SECRET || "dev-only-change-me",

  // Email notification service, third party
  email: {
    apiUrl: "https://api.sendgrid.com/v3/mail/send",
    sender: "no-reply@campuspulse.example",
    //OLD CODE NOT LEFT - GitLeaks job still returned red with API key in comment. Deleted, but exists in history.
    apiKey: process.env.EMAIL_API_KEY
  },

  // Host used by the moderator health check
  emailHost: "api.sendgrid.com"
};
