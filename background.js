"use strict";

browser.runtime.onMessage.addListener(async (message) => {
  if (!message) return;
  if (message.type === "KIRO_OPEN_OPTIONS") {
    await browser.runtime.openOptionsPage();
    return { ok: true };
  }
  if (message.type !== "KIRO_ANALYZE") return;
  const { text: question } = message;
  if (typeof question !== "string" || question.trim().length < 3 || question.length > 12000) {
    return { ok: false, error: "حدّد نص السؤال التدريبي أولًا (حتى 12000 حرف)." };
  }

  const settings = await browser.storage.local.get(["apiBase"]);
  const apiBase = (settings.apiBase || "").trim().replace(/\/+$/, "");
  if (!apiBase) return { ok: false, error: "لم يتم ضبط رابط خادم الذكاء الاصطناعي. افتح إعدادات Kiro AI." };

  try {
    const response = await fetch(apiBase + "/api/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `خطأ بالخادم (${response.status})`);
    return { ok: true, answer: data.answer || "لم يصل شرح من الخدمة." };
  } catch (error) {
    return { ok: false, error: error.message || "تعذر الاتصال بخدمة الذكاء الاصطناعي." };
  }
});
