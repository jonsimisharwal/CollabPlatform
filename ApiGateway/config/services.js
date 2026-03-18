require("dotenv").config();

module.exports = {
  AUTH_SERVICE: process.env.AUTH_SERVICE_URL,
  TASK_SERVICE: process.env.TASK_SERVICE_URL,
  CHAT_SERVICE: process.env.CHAT_SERVICE_URL 
};