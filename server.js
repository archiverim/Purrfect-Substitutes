import fs from "fs";
import path from "path";
import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const dataDir = path.resolve("./data");
fs.mkdirSync(dataDir, { recursive: true });

const db = await open({
  filename: path.join(dataDir, "history.db"),
  driver: sqlite3.Database
});

await db.exec(`
  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TEXT NOT NULL
  )
`);

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/ask", async (req, res) => {
  const question = String(req.body?.question || "").trim();
  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: question
    });

    const answer = response.output?.[0]?.content?.[0]?.text || "No answer returned";

    await db.run(
      "INSERT INTO history (question, answer, created_at) VALUES (?, ?, ?)",
      question,
      answer,
      new Date().toISOString()
    );

    res.json({ answer });
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ error: "Unable to get answer from AI" });
  }
});

app.get("/history", async (req, res) => {
  const rows = await db.all(
    "SELECT id, question, answer, created_at FROM history ORDER BY id DESC LIMIT 20"
  );
  res.json({ history: rows });
});

app.post("/history/clear", async (req, res) => {
  await db.run("DELETE FROM history");
  res.json({ cleared: true });
});

if (process.env.NODE_ENV !== "test") {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;