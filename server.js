require("dotenv").config();
const express = require("express");
const connectDb = require("./src/utils/connectDb");
const userRoutes = require("./src/routes/userRoutes");

const app = express();

app.use(express.json());

connectDb();

app.use(userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
