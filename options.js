"use strict";
const input = document.getElementById("apiBase");
const statusBox = document.getElementById("status");
(async () => {
  const saved = await browser.storage.local.get(["apiBase"]);
  input.value = saved.apiBase || "";
})();
document.getElementById("save").addEventListener("click", async () => {
  try {
    const value = input.value.trim().replace(/\/+$/, "");
    const url = new URL(value);
    if (url.protocol !== "https:" && !(url.hostname === "localhost" || url.hostname === "127.0.0.1")) {
      throw new Error("استخدم HTTPS للخوادم العامة.");
    }
    const originPattern = url.origin + "/*";
    const granted = await browser.permissions.request({ origins: [originPattern] });
    if (!granted) throw new Error("لم يتم منح صلاحية الاتصال بالخادم.");
    await browser.storage.local.set({ apiBase: value });
    statusBox.textContent = "تم حفظ الرابط ومنح الصلاحية.";
  } catch (e) { statusBox.textContent = e.message || "تعذر حفظ الإعدادات."; }
});
