const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector(".copy-status");
const yearLabel = document.querySelector("#year");

if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

if (copyButton && copyStatus) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const address = copyButton.dataset.copyEmail;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
      } else {
        const field = document.createElement("textarea");
        field.value = address;
        field.className = "clipboard-field";
        field.setAttribute("readonly", "");
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy command unavailable");
      }
      copyStatus.textContent = "メールアドレスをコピーしました。";
    } catch {
      copyStatus.textContent = "コピーできませんでした。メールアドレスを選択してください。";
    } finally {
      copyButton.focus();
    }
  });
}
