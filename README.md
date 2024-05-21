# Desafio-3-Compass

## Stack

<div align="left">
<img src="https://img.shields.io/badge/Node.js-339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Docker-2496ED.svg?style=for-the-badge&logo=Docker&logoColor=white" />
<img src="https://img.shields.io/badge/Express-000000.svg?style=for-the-badge&logo=Express&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E.svg?style=for-the-badge&logo=JavaScript&logoColor=black" />
</div>

## Execução do código:

## Passo 1 - Criando um arquivo .env

Crie um arquivo .env no diretório raiz do projeto e adicione as seguintes entradas:

```bash
DB_HOST = Nome do host do seu servidor de banco de dados MySQL
```

```bash
DB_USER = Nome de usuário para acessar o banco de dados MySQL
```

```bash
DB_PASSWORD = Senha para o usuário do banco de dados MySQL
```

```bash
DB_NAME = Nome do banco de dados onde os dados do motorista serão armazenados
```

```bash
DB_PORT = 3306
```

## Passo 2 - Construindo os containers api e db

No terminal, certifique-se de estar na pasta do projeto e digite:

```bash
docker-compose build
```

## Passo 3 - Iniciando a aplicação

No terminal, certifique-se de estar na pasta do projeto, digite:

```bash
docker-compose up -d
```
