async function loadTimes() {
    const data = await browser.storage.local.get({ times: {} });
    const table = document.getElementById("timeTable");

    const sorted = Object.entries(data.times).sort((a,b) => b[1]-a[1]);

    sorted.forEach(([domain, ms]) => {
        const row = document.createElement("tr");
        const siteCell = document.createElement("td");
        siteCell.textContent = domain;
        const timeCell = document.createElement("td");
        timeCell.textContent = (ms/60000).toFixed(1); // minutes
        row.appendChild(siteCell);
        row.appendChild(timeCell);
        table.appendChild(row);
    });
}

loadTimes();
