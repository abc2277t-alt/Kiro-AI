(() => {
  "use strict";
  if (window.top !== window) return;
  if (document.getElementById("kiro-ai-launcher")) return;

  const launcher = document.createElement("button");
  launcher.id = "kiro-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "فتح Kiro AI");
  launcher.title = "Kiro AI";
  launcher.innerHTML = '<span aria-hidden="true">🤖</span>';

  const panel = document.createElement("section");
  panel.id = "kiro-ai-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Kiro AI");
  panel.innerHTML = `
    <header class="kiro-head">
      <div class="kiro-brand"><span class="kiro-mark">🤖</span><div><strong>Kiro AI</strong><small>مساعد فهم الأسئلة التدريبية</small></div></div>
      <button class="kiro-close" type="button" aria-label="إغلاق">×</button>
    </header>
    <div class="kiro-body">
      <div class="kiro-notice">للتدريب والمذاكرة فقط. لا تستخدمه أثناء الاختبارات الرسمية.</div>
      <p class="kiro-help">حدّد نص السؤال التدريبي داخل الصفحة، ثم اضغط الزر أدناه. لن تقرأ الإضافة الصفحة تلقائيًا.</p>
      <button class="kiro-primary kiro-use-selection" type="button">استخدام النص المحدد</button>
      <label class="kiro-label" for="kiro-question">أو الصق السؤال هنا</label>
      <textarea id="kiro-question" rows="4" maxlength="12000" placeholder="اكتب السؤال التدريبي..."></textarea>
      <button class="kiro-primary kiro-submit" type="button">اشرح لي السؤال</button>
      <div class="kiro-status" aria-live="polite"></div>
      <article class="kiro-answer" hidden></article>
      <button class="kiro-settings" type="button">إعدادات الاتصال بالذكاء الاصطناعي</button>
      <small class="kiro-privacy">لا تجمع Kiro AI كلمات المرور أو بيانات الدخول. أرسل فقط السؤال الذي تختاره بنفسك إلى خادم الذكاء الاصطناعي الذي تضبطه.</small>
    </div>`;

  document.documentElement.append(launcher, panel);

  const close = () => panel.classList.remove("kiro-open");
  launcher.addEventListener("click", () => panel.classList.toggle("kiro-open"));
  panel.querySelector(".kiro-close").addEventListener("click", close);

  panel.querySelector(".kiro-use-selection").addEventListener("click", () => {
    const selected = String(window.getSelection() || "").trim();
    if (!selected) {
      showStatus("حدّد السؤال في الصفحة أولًا، ثم اضغط هذا الزر.", true);
      return;
    }
    panel.querySelector("#kiro-question").value = selected.slice(0, 12000);
    showStatus("تم إدراج النص المحدد. راجعه قبل الإرسال.", false);
  });

  panel.querySelector(".kiro-settings").addEventListener("click", () => {
    browser.runtime.sendMessage({ type: "KIRO_OPEN_OPTIONS" });
  });

  panel.querySelector(".kiro-submit").addEventListener("click", async () => {
    const question = panel.querySelector("#kiro-question").value.trim();
    const answerBox = panel.querySelector(".kiro-answer");
    if (question.length < 3) return showStatus("اكتب السؤال أو حدّده أولًا.", true);
    if (/كلمة المرور|password|رمز التحقق|otp/i.test(question)) {
      return showStatus("يبدو أن النص قد يحتوي على بيانات دخول. احذفها وأرسل نص السؤال فقط.", true);
    }

    const submitButton = panel.querySelector(".kiro-submit");
    submitButton.disabled = true;
    answerBox.hidden = true;
    showStatus("جارٍ طلب شرح من خدمة الذكاء الاصطناعي...", false);
    try {
      const result = await browser.runtime.sendMessage({ type: "KIRO_ANALYZE", text: question });
      if (!result || !result.ok) throw new Error(result?.error || "لم تصل استجابة.");
      answerBox.textContent = result.answer;
      answerBox.hidden = false;
      showStatus("اكتمل الشرح. راجع الخطوات وتأكد من فهمها.", false);
    } catch (error) {
      showStatus(error.message || "حدث خطأ غير متوقع.", true);
    } finally {
      submitButton.disabled = false;
    }
  });

  function showStatus(message, isError) {
    const element = panel.querySelector(".kiro-status");
    element.textContent = message;
    element.classList.toggle("kiro-error", !!isError);
  }

  // إعادة إنشاء الواجهة إذا أعادت المنصة بناء أجزاء من الصفحة.
  const observer = new MutationObserver(() => {
    if (!document.getElementById("kiro-ai-launcher")) document.documentElement.append(launcher);
    if (!document.getElementById("kiro-ai-panel")) document.documentElement.append(panel);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
})();
