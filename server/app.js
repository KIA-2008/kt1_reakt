import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connect from "./src/config/db.js";
import userRouter from "./src/routes/userRoute.js";
import recipeRouter from "./src/routes/recipeRoute.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

connect();

app.use("/api/user", userRouter);
app.use("/api/recipe", recipeRouter);

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => {
    console.log(`Сервер успешно запущен: http://localhost:${PORT}`);
});