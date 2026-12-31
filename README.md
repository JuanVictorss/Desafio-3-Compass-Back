# MyRide — Backend API (Desafio 3 Compass)

API REST em **Node.js**, **Express**, **TypeScript** e **MySQL 8**, containerizada com **Docker** e **Docker Compose**, responsável pelo cadastro e consulta de motoristas parceiros da plataforma **MyRide**.

**Frontend & Demo Online:** [https://juanvictorss.github.io/Desafio-3-Compass-Front/](https://juanvictorss.github.io/Desafio-3-Compass-Front/)

## Como Executar com Docker

```bash
docker compose up --build
```

A API ficará disponível em `http://localhost:5000` com o banco MySQL inicializado automaticamente via `sql/init.sql`.