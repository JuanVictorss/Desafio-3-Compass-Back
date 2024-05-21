"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const mysql2_1 = __importDefault(require("mysql2"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = 5000;
app.use(body_parser_1.default.json());
app.use((0, cors_1.default)({
    origin: "*",
    methods: ["POST"],
    allowedHeaders: ["Content-Type"],
}));
const connection = mysql2_1.default.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
});
connection.connect((err) => {
    if (err)
        throw err;
    console.log("Connected to MySQL database");
});
app.post("/api/submit-form", (req, res) => {
    const { firstName, lastName, email, country, city, referralCode, ownCar, carTypes, } = req.body;
    connection.query("SELECT COUNT(*) AS count FROM driver WHERE email = ?", [email], (err, results) => {
        if (err) {
            console.error("Erro ao verificar email:", err);
            return res.status(500).send("Erro interno do servidor");
        }
        const emailExists = results[0].count > 0;
        if (emailExists) {
            return res.status(400).send("Este email já foi cadastrado");
        }
        const sql = "INSERT INTO driver (firstName, lastName, email, country, city, referralCode, ownCar, carTypes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        const carTypesString = carTypes.join(",");
        connection.query(sql, [
            firstName,
            lastName,
            email,
            country,
            city,
            referralCode,
            ownCar,
            carTypesString,
        ], (err, result) => {
            if (err) {
                console.error("Erro ao inserir dados no banco de dados:", err);
                return res
                    .status(500)
                    .send("Erro ao inserir dados no banco de dados");
            }
            return res.status(200).send("Dados enviados com sucesso");
        });
    });
});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
