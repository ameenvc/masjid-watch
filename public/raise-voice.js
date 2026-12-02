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
    control.href = "mailto:?subject=Protect%20places%20of%20worship&body=" + encodeURIComponent(message.toWellFormed());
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
