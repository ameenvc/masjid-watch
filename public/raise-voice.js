document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-voice-copy], [data-voice-share], [data-voice-email]");
  const panel = control?.closest("[data-raise-voice]");
  if (!panel) return;

  const statement = panel.querySelector("#voice-statement");
  const status = panel.querySelector("[data-voice-status]");
  const message = statement.value.trim();
  status.textContent = "";

  if (!message) {
    event.preventDefault();
    status.textContent = "Enter a statement first.";
    statement.focus();
    return;
  }

  if (control.matches("[data-voice-email]")) {
    control.href = "mailto:?subject=Protect%20mosques%20in%20India&body=" + encodeURIComponent(message.toWellFormed());
    return;
  }

  if (control.matches("[data-voice-share]")) {
    navigator.share({ text: message }).catch((error) => {
      if (error.name !== "AbortError") status.textContent = "Sharing failed. You can copy the statement instead.";
    });
    return;
  }

  const selectStatement = () => {
    statement.focus();
    statement.select();
    status.textContent = "Statement selected. Use your device’s copy command.";
  };

  if (!navigator.clipboard?.writeText) {
    selectStatement();
    return;
  }
  navigator.clipboard.writeText(message).then(() => {
    status.textContent = "Statement copied.";
  }).catch(selectStatement);
});

function showVoiceControls() {
  for (const button of document.querySelectorAll("[data-voice-copy]")) button.hidden = false;
  if (typeof navigator.share === "function") {
    for (const button of document.querySelectorAll("[data-voice-share]")) button.hidden = false;
  }
}

showVoiceControls();
const voiceObserver = new MutationObserver(showVoiceControls);
voiceObserver.observe(document.body, { childList: true, subtree: true });

async function updatePetition(panel, data) {
  const form = panel.querySelector("[data-petition-form]");
  const button = panel.querySelector("[data-petition-sign]");
  const count = panel.querySelector("[data-petition-count]");
  const status = panel.querySelector("[data-petition-status]");

  try {
    const response = await fetch("/api/india-petition", {
      method: data ? "POST" : "GET",
      headers: data ? { "Content-Type": "application/json" } : {},
      body: data ? JSON.stringify(Object.fromEntries(data)) : undefined,
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Petition unavailable");
    const result = await response.json();
    if (!Number.isSafeInteger(result.count) || typeof result.signed !== "boolean") throw new Error("Invalid petition response");
    count.textContent = result.count.toLocaleString();
    panel.querySelector("[data-petition-fallback]").hidden = true;
    form.hidden = result.signed;
    button.disabled = result.signed;
    button.textContent = result.signed ? "Signed" : "Sign petition";
    status.textContent = result.signed ? "Your signature is recorded." : "One signature per signed-in account.";
  } catch {
    if (data) {
      button.disabled = false;
      status.textContent = "Your signature could not be confirmed. Try again.";
    } else if (panel.querySelector("[data-petition-fallback]").hidden) {
      status.textContent = "Signature count is temporarily unavailable.";
    }
  }
}

function loadPetition() {
  const panel = document.querySelector("[data-raise-voice]");
  if (!panel || panel.dataset.petitionLoaded) return;
  panel.dataset.petitionLoaded = "true";
  void updatePetition(panel);
}

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-petition-form]");
  if (!form) return;
  event.preventDefault();
  const button = form.querySelector("[data-petition-sign]");
  if (button.disabled) return;
  button.disabled = true;
  void updatePetition(form.closest("[data-raise-voice]"), new FormData(form));
});

loadPetition();
new MutationObserver(loadPetition).observe(document.body, { childList: true, subtree: true });
