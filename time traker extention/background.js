let activeTabId = null;
let activeStart = Date.now();

async function addTime(tabId) {
    if (activeTabId === null) return;

    try {
        const tab = await browser.tabs.get(activeTabId);
        const domain = new URL(tab.url).hostname;

        const data = await browser.storage.local.get({ times: {} });
        data.times[domain] = (data.times[domain] || 0) + (Date.now() - activeStart);
        await browser.storage.local.set({ times: data.times });
    } catch (e) {
        console.error(e);
    }
}

browser.tabs.onActivated.addListener(async (activeInfo) => {
    await addTime(activeTabId);
    activeTabId = activeInfo.tabId;
    activeStart = Date.now();
});

browser.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (tabId === activeTabId && changeInfo.status === "complete") {
        await addTime(activeTabId);
        activeStart = Date.now();
    }
});

browser.windows.getAll({ populate: true }).then(windows => {
    for (const win of windows) {
        for (const tab of win.tabs) {
            if (tab.active) {
                activeTabId = tab.id;
                activeStart = Date.now();
                break;
            }
        }
    }
});
