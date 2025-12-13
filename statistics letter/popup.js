function countLetters(text) {
  const counts = {};
  const letters = text.replace(/[^a-zA-Z]/g, "").toLowerCase();

  for (let char of letters) {
    counts[char] = (counts[char] || 0) + 1;
  }

  return { counts, total: letters.length };
}

function displayCounts(countsObj) {
  const tbody = document.querySelector("#letterTable tbody");
  tbody.innerHTML = "";

  const { counts, total } = countsObj;

  for (let letter of Object.keys(counts).sort()) {
    const tr = document.createElement("tr");
    const percent = ((counts[letter] / total) * 100).toFixed(2);
    tr.innerHTML = `<td>${letter}</td><td>${counts[letter]}</td><td>${percent}%</td>`;
    tbody.appendChild(tr);
  }
}

browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
  const tabId = tabs[0].id;
  browser.tabs.sendMessage(tabId, "getText").then((text) => {
    const countsObj = countLetters(text);
    displayCounts(countsObj);
  });
});
