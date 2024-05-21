import "dotenv/config";
import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import mysql from "mysql2";
import cors from "cors";

const app = express();
const port = 5000;

app.use(bodyParser.json());
app.use(
  cors({
    origin: "*",
    methods: ["POST"],
    allowedHeaders: ["Content-Type"],
  }) as unknown as express.RequestHandler
);

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL database");
});

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  referralCode: string;
  ownCar: boolean;
  carTypes: string[];
}

app.post("/api/submit-form", (req: Request, res: Response) => {
  const {
    firstName,
    lastName,
    email,
    country,
    city,
    referralCode,
    ownCar,
    carTypes,
  }: FormData = req.body;

  connection.query(
    "SELECT COUNT(*) AS count FROM driver WHERE email = ?",
    [email],
    (err, results) => {
      if (err) {
        console.error("Erro ao verificar email:", err);
        return res.status(500).send("Erro interno do servidor");
      }

      const emailExists = (results as any)[0].count > 0;
      if (emailExists) {
        return res.status(400).send("Este email já foi cadastrado");
      }

      const sql =
        "INSERT INTO driver (firstName, lastName, email, country, city, referralCode, ownCar, carTypes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
      const carTypesString = carTypes.join(",");

      connection.query(
        sql,
        [
          firstName,
          lastName,
          email,
          country,
          city,
          referralCode,
          ownCar,
          carTypesString,
        ],
        (err, result) => {
          if (err) {
            console.error("Erro ao inserir dados no banco de dados:", err);
            return res
              .status(500)
              .send("Erro ao inserir dados no banco de dados");
          }

          return res.status(200).send("Dados enviados com sucesso");
        }
      );
    }
  );
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
