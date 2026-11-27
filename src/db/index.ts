import { Pool } from "pg";
import config from "../config";

// Database Connection
export const pool = new Pool({ connectionString: config.DATABASE_URL });

// Create Table function
export const initDB = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            age INT,
            is_active BOOL DEFAULT true,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );
            `);
    console.log("DATABASE connected");
  } catch (error) {
    console.log(`>>>>>>>ERROR: ${error}`);
  }
};