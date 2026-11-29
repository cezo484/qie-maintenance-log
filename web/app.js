const config = window.QIE_MAINTENANCE_CONFIG;

const SELECTORS = {
  entryCount: "0x0cbb0f83",
  getEntry: "0xbae78d7b"
};

const sampleEntries = [
  {
    assetId: "PUMP-01",
    note: "Replaced seal and checked pressure",
    noteHash: "sample",
    timestamp: 1795948800,
    recorder: "0x0000000000000000000000000000000000000000"
  },
  {
    assetId: "MOTOR-7",
    note: "Cleaned fan cover and checked bearing noise",
    noteHash: "sample",
    timestamp: 1795952400,
    recorder: "0x0000000000000000000000000000000000000000"
  },
  {
    assetId: "HVAC-3",
    note: "Filter changed; airflow normal",
    noteHash: "sample",
    timestamp: 1795956000,
    recorder: "0x0000000000000000000000000000000000000000"
  }
];

function shortAddress(address) {
  if (!address || address.length < 12) return address || "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatTime(timestamp) {
  if (!timestamp) return "No timestamp";
  return new Date(Number(timestamp) * 1000).toLocaleString();
}

function renderEntries(entries) {
  const root = document.getElementById("entries");
  root.innerHTML = "";

  if (!entries.length) {
    root.innerHTML = "<p>No entries yet.</p>";
    return;
  }

  for (const entry of entries) {
    const card = document.createElement("article");
    card.className = "entry";
    card.innerHTML = `
      <h3>${entry.assetId}</h3>
      <p>${entry.note || "Note text is available in the EntryAdded event."}</p>
      <p class="meta">Recorder: ${shortAddress(entry.recorder)}</p>
      <p class="meta">Time: ${formatTime(entry.timestamp)}</p>
      <p class="meta">Note hash: ${entry.noteHash}</p>
    `;
    root.appendChild(card);
  }
}

async function rpcCall(method, params) {
  const response = await fetch(config.rpcUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params })
  });
  const json = await response.json();
  if (json.error) throw new Error(json.error.message || "RPC error");
  return json.result;
}

function wordAt(hex, index) {
  const start = 2 + index * 64;
  return hex.slice(start, start + 64);
}

function decodeUint(word) {
  return Number(BigInt(`0x${word}`));
}

function decodeAddress(word) {
  return `0x${word.slice(24)}`;
}

function decodeString(hex, offsetBytes) {
  const lengthWordIndex = offsetBytes / 32;
  const length = decodeUint(wordAt(hex, lengthWordIndex));
  const dataStart = 2 + (lengthWordIndex + 1) * 64;
  const dataHex = hex.slice(dataStart, dataStart + length * 2);
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; i += 1) {
    bytes[i] = parseInt(dataHex.slice(i * 2, i * 2 + 2), 16);
  }
  return new TextDecoder().decode(bytes);
}

function decodeEntry(hex) {
  const assetOffset = decodeUint(wordAt(hex, 0));
  return {
    assetId: decodeString(hex, assetOffset),
    noteHash: `0x${wordAt(hex, 1)}`,
    timestamp: decodeUint(wordAt(hex, 2)),
    recorder: decodeAddress(wordAt(hex, 3)),
    note: ""
  };
}

async function loadFromChain() {
  const status = document.getElementById("status");
  const addressBox = document.getElementById("contractAddress");

  if (!config.contractAddress) {
    addressBox.textContent = "Not deployed yet";
    status.textContent = "Demo mode: sample entries are shown until the mainnet contract address is added.";
    renderEntries(sampleEntries);
    return;
  }

  addressBox.textContent = config.contractAddress;
  status.textContent = "Reading entries from QIE mainnet...";

  const countHex = await rpcCall("eth_call", [
    { to: config.contractAddress, data: SELECTORS.entryCount },
    "latest"
  ]);
  const count = decodeUint(wordAt(countHex, 0));
  const entries = [];

  for (let i = 0; i < count; i += 1) {
    const indexWord = i.toString(16).padStart(64, "0");
    const entryHex = await rpcCall("eth_call", [
      { to: config.contractAddress, data: `${SELECTORS.getEntry}${indexWord}` },
      "latest"
    ]);
    entries.push(decodeEntry(entryHex));
  }

  status.textContent = `Live mode: ${count} entries read from QIE mainnet.`;
  renderEntries(entries);
}

document.getElementById("refreshButton").addEventListener("click", () => {
  loadFromChain().catch((error) => {
    document.getElementById("status").textContent = `Chain read failed: ${error.message}`;
  });
});

loadFromChain().catch((error) => {
  document.getElementById("status").textContent = `Chain read failed: ${error.message}`;
  renderEntries(sampleEntries);
});
