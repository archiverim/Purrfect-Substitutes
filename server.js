import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/ask", async (req, res) => {
  const question = req.body.question;

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: question
  });

  res.json({
    answer: response.output[0].content[0].text
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});