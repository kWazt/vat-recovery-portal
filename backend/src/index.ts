import express from "express";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const pool = new Pool({ connectionString: databaseUrl });

app.get("/", (_req, res) => {
  res.json({ message: "Hello from API" });
});

app.get("/health/db", async (_req, res) => {
  try {
    const { rows } = await pool.query<{ now: Date }>("SELECT NOW() AS now");
    res.json({ now: rows[0]?.now ?? null });
  } catch (error) {
    console.error("Database healthcheck failed", error);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
