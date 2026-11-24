import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { Pool } from "pg";
import config from "./config";

const app: Application = express();
const port = config.port;

// Middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// Database Connection
const pool = new Pool({ connectionString: config.DATABASE_URL });

// Create Table function
const initDB = async () => {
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

initDB();

// GET method
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is serving you root dish.",
    author: "Abdul Ahad",
  });
});

// POST method
app.post("/app/v1/users", (req: Request, res: Response) => {
  const { name, age, password } = req.body;

  res.status(200).json({
    success: "true",
    message: "You posted successfully",
    data: { name, age },
  });
});

app.listen(port, () => {
  console.log(`Server is walking on ${port}`);
});
