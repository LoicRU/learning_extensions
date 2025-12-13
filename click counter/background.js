browser.runtime.onMessage.addListener(async (msg) => {
    if (msg.type !== "CLICK") return;

    const now = new Date();
    const dayKey = now.toISOString().split("T")[0];
    const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
    const yearKey = `${now.getFullYear()}`;

    let data = await browser.storage.local.get({
        days: {},
        months: {},
        years: {}
    });

    data.days[dayKey] = (data.days[dayKey] || 0) + 1;
    data.months[monthKey] = (data.months[monthKey] || 0) + 1;
    data.years[yearKey] = (data.years[yearKey] || 0) + 1;

    await browser.storage.local.set(data);
});
