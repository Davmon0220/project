const siteName = "Smart Tax Solutions";
const supportEmail = "support@smarttaxsolutions.com";
const currentYear = new Date().getFullYear();
const tips = [
  "Keep receipts for deductions.",
  "Double-check your filing status.",
  "Upload documents early to avoid delays.",
  "Don’t forget state tax requirements."
];

const $ = (selector) => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
  const footerYearEl = $("#footerYear");
  if (footerYearEl) footerYearEl.textContent = currentYear;

  const nameInput = $("#nameInput");
  const greetingOutput = $("#greetingOutput");

  if (nameInput && greetingOutput) {
    nameInput.addEventListener("input", () => {
      const name = nameInput.value.trim();
      const displayName = name.length ? name : "there";
      greetingOutput.textContent = `Hi ${displayName}! Welcome to ${siteName}.`;
    });
  }

  const tipBox = $("#tipBox");
  if (tipBox) {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipBox.textContent = `Tip: ${randomTip}`;
  }

  const themeBtn = $("#themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("theme-dark");
      themeBtn.textContent = document.body.classList.contains("theme-dark")
        ? "Switch to Light Theme"
        : "Switch to Dark Theme";
    });
  }

  const username = $("#username");
  const email = $("#email");
  const taxYear = $("#taxYear");
  const filingType = $("#filingType");
  const preview = $("#livePreview");

  if (preview && (username || email || taxYear || filingType)) {
    const updatePreview = () => {
      const u = username?.value?.trim() || "—";
      const e = email?.value?.trim() || "—";
      const y = taxYear?.value || "—";
      const f = filingType?.value || "—";
      preview.innerHTML = `
        <strong>Live Preview</strong><br>
        Username: ${u}<br>
        Email: ${e}<br>
        Tax Year: ${y}<br>
        Filing Type: ${f}
      `;
    };

    [username, email, taxYear, filingType].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    });

    updatePreview();
  }

  const estimateType = $("#estimateType");
  const estimateOutput = $("#estimateOutput");

  const priceMap = {
    w2: 99,
    w2_dependents: 149,
    self_employed: 249,
    small_business: 399
  };

  if (estimateType && estimateOutput) {
    estimateType.addEventListener("change", () => {
      const key = estimateType.value;
      const amount = priceMap[key];
      estimateOutput.textContent = amount
        ? `Estimated price: $${amount}`
        : "Choose a filing type to see an estimate.";
    });
  }

  const emailSpan = $("#supportEmail");
  if (emailSpan) emailSpan.textContent = supportEmail;
});

if (!sessionStorage.getItem("sts_seenPopup")) {
  sessionStorage.setItem("sts_seenPopup", "true");

  const goRegister = confirm(
    "Smart Tax Solutions reminder:\nAppointments fill fast during tax season.\n\nWould you like to register now?"
  );

  if (goRegister) {
    window.location.href = "registration.html";
  }
}
