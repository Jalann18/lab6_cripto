const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  user: process.env.POSTGRESQL_USERNAME,
  host: (process.env.NODE_ENV == "production") ? "postgres" : "localhost",
  database: process.env.POSTGRESQL_DATABASE,
  password: process.env.POSTGRESQL_PASSWORD,
  port: 5432,
});

app.get("/api/health", async(_, res) => {
  res.status(200).json({ timestamp: (new Date(Date.now())).toISOString() });
});

app.get("/api/users", async(req, res) => {
  const userId = req.query.id;

  if (!req.query.id) {
    return res.status(400).json({ error: "id field is missing" });
  }

  try {
    const result = await pool.query(`SELECT id, name, secret FROM users WHERE id = '${userId}'`);

    console.log(`Rows: ${result.rowCount}`)

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" }); 
    }

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Server error", details: error.message });
  }
});

app.listen(3000, () => {
  console.log(`Servidor escuchando en localhost:3000`);
});
