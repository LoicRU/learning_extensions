function getTextFromPage() {
  return document.body.innerText;
}

browser.runtime.onMessage.addListener((message) => {
  if (message === "getText") {
    return Promise.resolve(getTextFromPage());
  }
});
