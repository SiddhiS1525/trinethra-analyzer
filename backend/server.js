const express = require("express");
const cors = require("cors");

// node-fetch fix
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  try {
    const transcript = req.body.text;

    const prompt = `
You are an expert evaluator.

Return ONLY valid JSON. No explanation, no notes.

{
  "evidence": [
    {"quote": "exact quote from transcript", "type": "positive or negative"}
  ],
  "score": "1-10",
  "reason": "reason for score",
  "kpi": ["relevant KPIs"],
  "gaps": ["missing areas"],
  "questions": ["3 follow-up questions"]
}

Transcript:
${transcript}
`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false
      })
    });

    const data = await response.json();

    // 🔥 CLEAN JSON FIX (handles extra text भी)
    let text = data.response;

    // extract only JSON part
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;

    if (start !== -1 && end !== -1) {
      text = text.substring(start, end);
    }

    let result;
    try {
      result = JSON.parse(text);
    } catch {
      result = { raw: data.response };
    }

    res.json(result);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});