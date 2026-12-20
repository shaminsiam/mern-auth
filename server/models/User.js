import mongoose from "mongoose";
const dns = require('dns');

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);