import cors from "cors";
import "dotenv/config";
import express from "express";
import { pobierzKursy } from "./nbp";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.get("/rates", async (req, res) => {
  try {
    const kursy = await pobierzKursy();
    res.json(kursy);
  } catch (error) {
    console.error(error);
    res.status(502).json({
      error: "Nie udało się pobrać kursów walut",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
