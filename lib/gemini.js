const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export async function explainWithGemini(question) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const e = new Error("مفتاح Gemini غير موجود في إعدادات Vercel.");
    e.status = 503;
    throw e;
  }

  const prompt = [
    "أنت مساعد تعليمي يشرح أسئلة التدريب والمذاكرة فقط.",
    "اشرح باللغة العربية الفصحى المبسطة، خطوة بخطوة.",
    "إذا كان النص اختبارًا رسميًا جاريًا أو امتحانًا مراقبًا، ارفض إعطاء الإجابة.",
    "إذا كانت المعطيات غير كافية، وضّح ما ينقص.",
    "اشرح هذا السؤال التدريبي:",
    question
  ].join("\n");

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const e = new Error(payload.error?.message || "فشل الاتصال بـ Gemini");
    e.status = response.status >= 500 ? 502 : response.status;
    throw e;
  }

  const answer = (payload.candidates?.[0]?.content?.parts || [])
    .map(p => p.text || "")
    .join("\n")
    .trim();

  if (!answer) {
    throw new Error("Gemini لم يرجع إجابة.");
  }

  return answer;
}
