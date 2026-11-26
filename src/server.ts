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
app.post("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const { name, email, age, password } = req.body;

    const result = await pool.query(
      `
        INSERT INTO users (name, email, password, age) 
        VALUES ($1, $2, $3, $4) RETURNING *
        `,
      [name, email, password, age],
    );

    res.status(201).json({
      success: true,
      message: "You posted successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message, // "Server is fall in live with an error!"
      data: error,
    });
  }
});

// GET All method
app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
    SELECT * FROM users
    `);
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
});

// UPDATE a single value api
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, password, age, is_active } = req.body;

    const result = await pool.query(
      `
    UPDATE users
    SET
    name = COALESCE($2, name),
    password = COALESCE($3, password),
    age = COALESCE($4, age),
    is_active = COALESCE($5, is_active)
    WHERE id = $1 RETURNING *
    `,
      [id, name ?? null, password ?? null, age ?? null, is_active ?? null],
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: `User not found!`,
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Users updated successfully",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
});

// DELETE a single value api
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
    DELETE FROM users WHERE id = $1 RETURNING *
    `,
      [id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: `User not found!`,
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Users deleted successfully",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
});

app.listen(port, () => {
  console.log(`Server is walking on ${port}`);
});
