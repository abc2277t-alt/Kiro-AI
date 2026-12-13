"use strict";

const input = document.getElementById("apiBase");
const statusBox = document.getElementById("status");

(async () => {
  try {
    const saved = await browser.storage.local.get(["apiBase"]);
    input.value = saved.apiBase || "https://kiro-ai-hir5.vercel.app";
  } catch {
    statusBox.textContent = "تعذر تحميل الإعدادات المحفوظة.";
  }
})();

document.getElementById("save").addEventListener("click", async () => {
  try {
    const value = input.value.trim().replace(/\/+$/, "");
    const url = new URL(value);
    if (url.protocol !== "https:" && !(url.hostname === "localhost" || url.hostname === "127.0.0.1")) {
      throw new Error("استخدم HTTPS للخوادم العامة.");
    }
    if (url.pathname !== "/" || url.search || url.hash) {
      throw new Error("أدخل رابط Vercel الأساسي فقط، دون /api أو مسارات إضافية.");
    }

    const originPattern = url.origin + "/*";
    const granted = await browser.permissions.request({ origins: [originPattern] });
    if (!granted) throw new Error("لم يتم منح صلاحية الاتصال بالخادم.");

    await browser.storage.local.set({ apiBase: url.origin });
    statusBox.textContent = "تم حفظ الرابط ومنح الصلاحية. يمكنك الآن تجربة الإضافة.";
  } catch (error) {
    statusBox.textContent = error.message || "تعذر حفظ الإعدادات.";
  }
});
