import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { connectDB } from "./database/database.js";
import router from "./routes/note.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan("dev"))
app.use(express.json());
connectDB();

app.use(router);

app.listen(4000, () => {
  console.log(`Server is running on PORT:${PORT}`);
});
