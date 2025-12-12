const textarea = document.getElementById("notes");

browser.storage.local.get("quick_notes").then((result) => {
  if (result.quick_notes) {
    textarea.value = result.quick_notes;
  }
});

textarea.addEventListener("input", () => {
  browser.storage.local.set({ quick_notes: textarea.value });
});
