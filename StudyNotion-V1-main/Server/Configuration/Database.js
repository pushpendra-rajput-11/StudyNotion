const mongoose = require("mongoose");
require("dotenv").config();
let pending;
exports.connect = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!pending) {
    if (!process.env.MONGODB_URL) throw new Error("MONGODB_URL is not configured");
    pending = mongoose.connect(process.env.MONGODB_URL).catch(err => { pending = undefined; throw err; });
  }
  return pending;
};
