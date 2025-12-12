browser.contextMenus.create({
    id: "dictionary",
    title: "Chercher '%s' sur Wikipedia",
    contexts: ["selection"]
});

browser.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId === "dictionary") {
        const url = `https://fr.wikipedia.org/wiki/${encodeURIComponent(info.selectionText)}`;
        browser.tabs.create({ url });
    }
});
