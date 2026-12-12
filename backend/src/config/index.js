import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const config = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 8000,
  mongodbUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/product_inventory",
  jwt: {
    secret: process.env.JWT_SECRET || "dev_secret_change_me",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  throttle: {
    ttlMs: Number(process.env.THROTTLE_TTL_MS) || 60000,
    limit: Number(process.env.THROTTLE_LIMIT) || 100,
  },
};

export default config;
