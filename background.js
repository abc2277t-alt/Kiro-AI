"use strict";

browser.runtime.onMessage.addListener(async (message) => {
  if (!message) return;

  if (message.type === "KIRO_OPEN_OPTIONS") {
    await browser.runtime.openOptionsPage();
    return { ok: true };
  }
  if (message.type !== "KIRO_ANALYZE") return;

  const question = message.text;
  if (typeof question !== "string" || question.trim().length < 3 || question.length > 12000) {
    return { ok: false, error: "حدّد نص السؤال التدريبي أولًا (حتى 12000 حرف)." };
  }

  const settings = await browser.storage.local.get(["apiBase"]);
  const apiBase = (settings.apiBase || "").trim().replace(/\/+$/, "");
  if (!apiBase) {
    return { ok: false, error: "لم يتم ضبط رابط خادم الذكاء الاصطناعي. افتح إعدادات Kiro AI." };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);
    let response;
    try {
      response = await fetch(`${apiBase}/api/explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || `خطأ بالخادم (${response.status})`);
    }
    if (typeof data.answer !== "string" || !data.answer.trim()) {
      throw new Error("وصل رد من الخادم لكنه لا يحتوي على شرح. تحقق من سجل Vercel.");
    }
    return { ok: true, answer: data.answer };
  } catch (error) {
    const message = error.name === "AbortError"
      ? "انتهت مهلة الاتصال بالخادم. حاول مرة أخرى."
      : (error.message || "تعذر الاتصال بخدمة الذكاء الاصطناعي.");
    return { ok: false, error: message };
  }
});
