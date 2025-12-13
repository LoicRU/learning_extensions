async function loadStats() {
    const data = await browser.storage.local.get({
        days: {},
        months: {},
        years: {},
        enabled: true
    });

    const now = new Date();
    const dayKey = now.toISOString().split("T")[0];
    const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
    const yearKey = `${now.getFullYear()}`;

    const today = data.days[dayKey] || 0;
    const month = data.months[monthKey] || 0;
    const year = data.years[yearKey] || 0;

    const avgDay = (Object.values(data.days).reduce((a, b) => a + b, 0))
                 / Object.keys(data.days).length || 0;

    const avgMonth = (Object.values(data.months).reduce((a, b) => a + b, 0))
                   / Object.keys(data.months).length || 0;

    document.getElementById("today").textContent = today;
    document.getElementById("month").textContent = month;
    document.getElementById("year").textContent = year;

    document.getElementById("avgDay").textContent = avgDay.toFixed(1);
    document.getElementById("avgMonth").textContent = avgMonth.toFixed(1);

}

loadStats();
