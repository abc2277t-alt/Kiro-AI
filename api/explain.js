import { explainWithGemini } from "../lib/gemini.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const question =
    typeof req.body?.question === "string"
      ? req.body.question.trim()
      : "";

  if (question.length < 3 || question.length > 12000) {
    return res.status(400).json({
      error: "نص السؤال غير صالح أو طويل جدًا."
    });
  }

  try {
    const answer = await explainWithGemini(question);
    return res.status(200).json({ answer });
  } catch (e) {
    return res.status(e.status || 502).json({
      error: e.message || "تعذر الاتصال بخدمة Gemini."
    });
  }
}
