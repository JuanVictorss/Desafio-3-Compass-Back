import "dotenv/config";
import cors from "cors";
import express, { Request, Response } from "express";
import mysql from "mysql2/promise";

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "myride",
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
});

interface DriverPayload {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  referralCode?: string;
  ownCar: boolean;
  carTypes: string[];
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/drivers", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, firstName, lastName, email, country, city, ownCar, carTypes, createdAt FROM driver ORDER BY id DESC LIMIT 50"
    );
    return res.status(200).json(rows);
  } catch (err) {
    console.error("Erro ao consultar motoristas:", err);
    return res.status(500).json({ message: "Erro interno ao listar motoristas" });
  }
});

app.post("/api/submit-form", async (req: Request, res: Response) => {
  const {
    firstName,
    lastName,
    email,
    country,
    city,
    referralCode = "",
    ownCar = false,
    carTypes = [],
  }: DriverPayload = req.body;

  if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !country || !city) {
    return res.status(400).json({ message: "Preencha todos os campos obrigatórios." });
  }

  if (!Array.isArray(carTypes) || carTypes.length === 0) {
    return res.status(400).json({ message: "Selecione pelo menos uma categoria de veículo." });
  }

  try {
    const [existing] = await pool.query("SELECT id FROM driver WHERE email = ? LIMIT 1", [
      email.trim().toLowerCase(),
    ]);

    if (Array.isArray(existing) && existing.length > 0) {
      return res.status(409).json({ message: "Este e-mail já foi cadastrado." });
    }

    await pool.query(
      `INSERT INTO driver (firstName, lastName, email, country, city, referralCode, ownCar, carTypes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        firstName.trim(),
        lastName.trim(),
        email.trim().toLowerCase(),
        country,
        city,
        referralCode.trim(),
        Boolean(ownCar),
        carTypes.join(","),
      ]
    );

    return res.status(201).json({ message: "Motorista cadastrado com sucesso!" });
  } catch (err) {
    console.error("Erro ao salvar motorista:", err);
    return res.status(500).json({ message: "Erro ao inserir dados no banco de dados." });
  }
});

app.listen(port, () => {
  console.log(`MyRide API rodando na porta ${port}`);
});