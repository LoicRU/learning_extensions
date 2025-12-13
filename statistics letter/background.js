browser.tabs.onActivated.addListener(info => {
  console.log("Onglet actif :", info.tabId);
});