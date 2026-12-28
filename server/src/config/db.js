import mongoose from "mongoose";

export default async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/recipes");
        console.log("Успешное подключение к БД");
    } catch (err) {
        console.log("Ошибка при подключении к БД: " + err);
        process.exit(1);
    }
}