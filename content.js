(() => {
  "use strict";
  if (window.top !== window) return;
  if (document.getElementById("kiro-ai-launcher")) return;

  const launcher = document.createElement("button");
  launcher.id = "kiro-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "ظپطھط­ Kiro AI");
  launcher.title = "Kiro AI";
  launcher.innerHTML = '<span aria-hidden="true">ًں¤–</span>';

  const panel = document.createElement("section");
  panel.id = "kiro-ai-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Kiro AI");
  panel.innerHTML = `
    <header class="kiro-head">
      <div class="kiro-brand"><span class="kiro-mark">ًں¤–</span><div><strong>Kiro AI</strong><small>ظ…ط³ط§ط¹ط¯ ظپظ‡ظ… ط§ظ„ط£ط³ط¦ظ„ط© ط§ظ„طھط¯ط±ظٹط¨ظٹط©</small></div></div>
      <button class="kiro-close" type="button" aria-label="ط¥ط؛ظ„ط§ظ‚">أ—</button>
    </header>
    <div class="kiro-body">
      <div class="kiro-notice">ظ„ظ„طھط¯ط±ظٹط¨ ظˆط§ظ„ظ…ط°ط§ظƒط±ط© ظپظ‚ط·. ظ„ط§ طھط³طھط®ط¯ظ…ظ‡ ط£ط«ظ†ط§ط، ط§ظ„ط§ط®طھط¨ط§ط±ط§طھ ط§ظ„ط±ط³ظ…ظٹط©.</div>
      <p class="kiro-help">ط­ط¯ظ‘ط¯ ظ†طµ ط§ظ„ط³ط¤ط§ظ„ ط§ظ„طھط¯ط±ظٹط¨ظٹ ط¯ط§ط®ظ„ ط§ظ„طµظپط­ط©طŒ ط«ظ… ط§ط¶ط؛ط· ط§ظ„ط²ط± ط£ط¯ظ†ط§ظ‡. ظ„ظ† طھظ‚ط±ط£ ط§ظ„ط¥ط¶ط§ظپط© ط§ظ„طµظپط­ط© طھظ„ظ‚ط§ط¦ظٹظ‹ط§.</p>
      <button class="kiro-primary kiro-use-selection" type="button">ط§ط³طھط®ط¯ط§ظ… ط§ظ„ظ†طµ ط§ظ„ظ…ط­ط¯ط¯</button>
      <label class="kiro-label" for="kiro-question">ط£ظˆ ط§ظ„طµظ‚ ط§ظ„ط³ط¤ط§ظ„ ظ‡ظ†ط§</label>
      <textarea id="kiro-question" rows="4" maxlength="12000" placeholder="ط§ظƒطھط¨ ط§ظ„ط³ط¤ط§ظ„ ط§ظ„طھط¯ط±ظٹط¨ظٹ..."></textarea>
      <button class="kiro-primary kiro-submit" type="button">ط§ط´ط±ط­ ظ„ظٹ ط§ظ„ط³ط¤ط§ظ„</button>
      <div class="kiro-status" aria-live="polite"></div>
      <article class="kiro-answer" hidden></article>
      <button class="kiro-settings" type="button">ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ط§طھطµط§ظ„ ط¨ط§ظ„ط°ظƒط§ط، ط§ظ„ط§طµط·ظ†ط§ط¹ظٹ</button>
      <small class="kiro-privacy">ظ„ط§ طھط¬ظ…ط¹ Kiro AI ظƒظ„ظ…ط§طھ ط§ظ„ظ…ط±ظˆط± ط£ظˆ ط¨ظٹط§ظ†ط§طھ ط§ظ„ط¯ط®ظˆظ„. ط£ط±ط³ظ„ ظپظ‚ط· ط§ظ„ط³ط¤ط§ظ„ ط§ظ„ط°ظٹ طھط®طھط§ط±ظ‡ ط¨ظ†ظپط³ظƒ ط¥ظ„ظ‰ ط®ط§ط¯ظ… ط§ظ„ط°ظƒط§ط، ط§ظ„ط§طµط·ظ†ط§ط¹ظٹ ط§ظ„ط°ظٹ طھط¶ط¨ط·ظ‡.</small>
    </div>`;
  document.documentElement.append(launcher, panel);

  const close = () => panel.classList.remove("kiro-open");
  launcher.addEventListener("click", () => panel.classList.toggle("kiro-open"));
  panel.querySelector(".kiro-close").addEventListener("click", close);
  panel.querySelector(".kiro-use-selection").addEventListener("click", () => {
    const selected = String(window.getSelection() || "").trim();
    if (!selected) {
      showStatus("ط­ط¯ظ‘ط¯ ط§ظ„ط³ط¤ط§ظ„ ظپظٹ ط§ظ„طµظپط­ط© ط£ظˆظ„ظ‹ط§طŒ ط«ظ… ط§ط¶ط؛ط· ظ‡ط°ط§ ط§ظ„ط²ط±.", true);
      return;
    }
    panel.querySelector("#kiro-question").value = selected.slice(0, 12000);
    showStatus("طھظ… ط¥ط¯ط±ط§ط¬ ط§ظ„ظ†طµ ط§ظ„ظ…ط­ط¯ط¯. ط±ط§ط¬ط¹ظ‡ ظ‚ط¨ظ„ ط§ظ„ط¥ط±ط³ط§ظ„.", false);
  });
  panel.querySelector(".kiro-settings").addEventListener("click", () => {
    browser.runtime.sendMessage({ type: "KIRO_OPEN_OPTIONS" });
  });
  panel.querySelector(".kiro-submit").addEventListener("click", async () => {
    const question = panel.querySelector("#kiro-question").value.trim();
    const answerBox = panel.querySelector(".kiro-answer");
    if (question.length < 3) return showStatus("ط§ظƒطھط¨ ط§ظ„ط³ط¤ط§ظ„ ط£ظˆ ط­ط¯ظ‘ط¯ظ‡ ط£ظˆظ„ظ‹ط§.", true);
    if (/ظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط±|password|ط±ظ…ط² ط§ظ„طھط­ظ‚ظ‚|otp/i.test(question)) {
      return showStatus("ظٹط¨ط¯ظˆ ط£ظ† ط§ظ„ظ†طµ ظ‚ط¯ ظٹط­طھظˆظٹ ط¹ظ„ظ‰ ط¨ظٹط§ظ†ط§طھ ط¯ط®ظˆظ„. ط§ط­ط°ظپظ‡ط§ ظˆط£ط±ط³ظ„ ظ†طµ ط§ظ„ط³ط¤ط§ظ„ ظپظ‚ط·.", true);
    }
    panel.querySelector(".kiro-submit").disabled = true;
    answerBox.hidden = true;
    showStatus("ط¬ط§ط±ظچ ط·ظ„ط¨ ط´ط±ط­ ظ…ظ† ط®ط¯ظ…ط© ط§ظ„ط°ظƒط§ط، ط§ظ„ط§طµط·ظ†ط§ط¹ظٹ...", false);
    try {
      const result = await browser.runtime.sendMessage({ type: "KIRO_ANALYZE", text: question });
      if (!result || !result.ok) throw new Error(result?.error || "ظ„ظ… طھطµظ„ ط§ط³طھط¬ط§ط¨ط©.");
      answerBox.textContent = result.answer;
      answerBox.hidden = false;
      showStatus("ط§ظƒطھظ…ظ„ ط§ظ„ط´ط±ط­. ط±ط§ط¬ط¹ ط§ظ„ط®ط·ظˆط§طھ ظˆطھط£ظƒط¯ ظ…ظ† ظپظ‡ظ…ظ‡ط§.", false);
    } catch (error) {
      showStatus(error.message || "ط­ط¯ط« ط®ط·ط£ ط؛ظٹط± ظ…طھظˆظ‚ط¹.", true);
    } finally {
      panel.querySelector(".kiro-submit").disabled = false;
    }
  });

  function showStatus(message, isError) {
    const el = panel.querySelector(".kiro-status");
    el.textContent = message;
    el.classList.toggle("kiro-error", !!isError);
  }

  // ط¥ط¹ط§ط¯ط© ط¥ظ†ط´ط§ط، ط§ظ„ط²ط± ط¥ط°ط§ ط£ط¹ط§ط¯طھ ط§ظ„ظ…ظ†طµط© ط¨ظ†ط§ط، ط£ط¬ط²ط§ط، ظ…ظ† ظˆط§ط¬ظ‡ط© ط§ظ„طµظپط­ط©.
  const observer = new MutationObserver(() => {
    if (!document.getElementById("kiro-ai-launcher")) document.documentElement.append(launcher);
    if (!document.getElementById("kiro-ai-panel")) document.documentElement.append(panel);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
})();
