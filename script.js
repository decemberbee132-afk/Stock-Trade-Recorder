let trades = [];

document.getElementById('calculateBtn').addEventListener('click', () => {
  const buyDate = document.getElementById('buyDate').value;
  const stockCode = document.getElementById('stockCode').value;
  const A = parseFloat(document.getElementById('buyPrice').value);
  const N = parseFloat(document.getElementById('quantity').value);
  const SL = parseFloat(document.getElementById('stopLoss').value);
  const TP = parseFloat(document.getElementById('takeProfit').value);
  const sellDate = document.getElementById('sellDate').value;
  const B = parseFloat(document.getElementById('sellPrice').value);

  if (!buyDate || !stockCode || isNaN(A) || isNaN(N) || isNaN(SL) || isNaN(TP)) {
    alert("Please fill all required fields correctly!");
    return;
  }

  const C = (A * N) + (A * N * 0.0112);
  const avgPrice = C / N;
  const X = C - (SL * N - (SL * N * 0.0112));
  const Y = (TP * N - (TP * N * 0.0112)) - C;

  let realisedPL = "-";
  let plPercent = "-";
  if (!isNaN(B) && B > 0) {
    realisedPL = (B * N - (B * N * 0.0112)) - C;
    plPercent = ((realisedPL / C) * 100).toFixed(2) + "%";
  }

  // Display results
  document.getElementById('totalCost').innerText = C.toFixed(2);
  document.getElementById('avgPrice').innerText = avgPrice.toFixed(2);
  document.getElementById('risk').innerText = X.toFixed(2);
  document.getElementById('reward').innerText = Y.toFixed(2);
  document.getElementById('realisedPL').innerText = realisedPL === "-" ? "-" : realisedPL.toFixed(2);
  document.getElementById('plPercent').innerText = plPercent;

  // Save trade to list
  const trade = {
    buyDate, stockCode, A, N, SL, TP, sellDate, B: isNaN(B) ? "" : B,
    totalCost: C.toFixed(2),
    avgPrice: avgPrice.toFixed(2),
    risk: X.toFixed(2),
    reward: Y.toFixed(2),
    realisedPL: realisedPL === "-" ? "" : realisedPL.toFixed(2),
    plPercent
  };

  trades.push(trade);
  updateTable();
});

function updateTable() {
  const tbody = document.querySelector("#tradeTable tbody");
  tbody.innerHTML = "";
  trades.forEach(trade => {
    const row = document.createElement("tr");
    for (let key in trade) {
      const cell = document.createElement("td");
      cell.textContent = trade[key];
      row.appendChild(cell);
    }
    tbody.appendChild(row);
  });
}

// Download CSV
document.getElementById('downloadCSV').addEventListener('click', () => {
  if (trades.length === 0) {
    alert("No trades to export!");
    return;
  }

  const headers = Object.keys(trades[0]);
  const csvRows = [headers.join(",")];

  trades.forEach(trade => {
    const values = headers.map(h => `"${trade[h]}"`);
    csvRows.push(values.join(","));
  });

  const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Trade_Records.csv";
  a.click();
  URL.revokeObjectURL(url);
});
