import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT,
  DATABASE_URL_POOLED: process.env.DATABASE_URL_POOLED,
  DATABASE_URL: process.env.DATABASE_URL,
};

export default config;
