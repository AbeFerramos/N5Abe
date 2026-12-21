const STORAGE_KEY = "n5_montantes_v1";

const BOMBAS = {
  0: "Sin asignar / Por determinar",
  1: "Bomba 1: Ala Curta · Laboratorios (fancoils)",
  2: "Bomba 2: Ala Curta · Despachos (cassettes)",
  3: "Bomba 3: Ala Curta · Aire exterior y UTAs",
  4: "Bomba 4: Ala Larga · Aire exterior y UTAs",
  5: "Bomba 5: Ala Larga · Despachos y comedor (desagüe 4º patinillo del medio)",
  6: "Bomba 6: Ala Larga · Laboratorios (desagüe 3er patinillo del principio)",
  7: "Bomba 7: Hall y salas principal",
  8: "Bomba 8: Sala de Actes",
  9: "Bomba 9: Radiadors (Circuit general)"
};

const DEFAULT_ESPACIOS = [
  // P3 ALA CURTA
  { id: "3Q0309", planta: "P3 - Ala Curta", fila: "top", orden: 1, code: "3Q0309-3Q0318", nombre: "Mòduls Tècnics Sup.", tipo: "tech", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0305", planta: "P3 - Ala Curta", fila: "top", orden: 2, code: "3Q0305", nombre: "Pas de Distribució", tipo: "tech", bomba: 3, verificado: false, notas: "" },
  { id: "3Q0303", planta: "P3 - Ala Curta", fila: "bottom", orden: 1, code: "3Q0303", nombre: "Laboratori 1", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0304", planta: "P3 - Ala Curta", fila: "bottom", orden: 2, code: "3Q0304", nombre: "Laboratori 2", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0321", planta: "P3 - Ala Curta", fila: "bottom", orden: 3, code: "3Q0321-3Q0322", nombre: "Espai Tècnic", tipo: "tech", bomba: 3, verificado: false, notas: "" },

  // P2 ALA CURTA
  { id: "3Q0203", planta: "P2 - Ala Curta", fila: "top", orden: 1, code: "3Q0203 / 3Q0202", nombre: "Office i Magatzem 1", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0231", planta: "P2 - Ala Curta", fila: "top", orden: 2, code: "3Q0231", nombre: "Despatx 11", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0233", planta: "P2 - Ala Curta", fila: "top", orden: 3, code: "3Q0233", nombre: "Despatx 12", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0234", planta: "P2 - Ala Curta", fila: "top", orden: 4, code: "3Q0234", nombre: "Despatx 13", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0236", planta: "P2 - Ala Curta", fila: "top", orden: 5, code: "3Q0236", nombre: "Despatx 14", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0237", planta: "P2 - Ala Curta", fila: "top", orden: 6, code: "3Q0237", nombre: "Despatx 15", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0239", planta: "P2 - Ala Curta", fila: "top", orden: 7, code: "3Q0239", nombre: "Despatx 16", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0232", planta: "P2 - Ala Curta", fila: "bottom", orden: 1, code: "3Q0232", nombre: "Laboratori 4", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0235", planta: "P2 - Ala Curta", fila: "bottom", orden: 2, code: "3Q0235", nombre: "Laboratori 5", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0238", planta: "P2 - Ala Curta", fila: "bottom", orden: 3, code: "3Q0238", nombre: "Laboratori 6", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0242", planta: "P2 - Ala Curta", fila: "bottom", orden: 4, code: "3Q0242", nombre: "Espai Tècnic", tipo: "tech", bomba: 3, verificado: false, notas: "" },

  // P2 ALA LARGA
  { id: "3Q0209", planta: "P2 - Ala Larga", fila: "top", orden: 1, code: "3Q0209", nombre: "Despatx 202", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0210", planta: "P2 - Ala Larga", fila: "top", orden: 2, code: "3Q0210", nombre: "Despatx 204", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0212", planta: "P2 - Ala Larga", fila: "top", orden: 3, code: "3Q0212", nombre: "Despatx 206", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0213", planta: "P2 - Ala Larga", fila: "top", orden: 4, code: "3Q0213", nombre: "Despatx 208", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0216", planta: "P2 - Ala Larga", fila: "top", orden: 5, code: "3Q0216", nombre: "Despatx 210", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0217", planta: "P2 - Ala Larga", fila: "top", orden: 6, code: "3Q0217", nombre: "Magatzem 212", tipo: "tech", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0220", planta: "P2 - Ala Larga", fila: "top", orden: 7, code: "3Q0220", nombre: "Despatx 214", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0221", planta: "P2 - Ala Larga", fila: "top", orden: 8, code: "3Q0221", nombre: "Despatx 216", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0223", planta: "P2 - Ala Larga", fila: "top", orden: 9, code: "3Q0223", nombre: "Despatx 218", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0224", planta: "P2 - Ala Larga", fila: "top", orden: 10, code: "3Q0224", nombre: "Despatx 220", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0207", planta: "P2 - Ala Larga", fila: "bottom", orden: 1, code: "3Q0207", nombre: "Laboratori 201a", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0208", planta: "P2 - Ala Larga", fila: "bottom", orden: 2, code: "3Q0208", nombre: "Laboratori 201b", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0211", planta: "P2 - Ala Larga", fila: "bottom", orden: 3, code: "3Q0211", nombre: "Laboratori 203", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0214", planta: "P2 - Ala Larga", fila: "bottom", orden: 4, code: "3Q0214", nombre: "Laboratori 205a", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0215", planta: "P2 - Ala Larga", fila: "bottom", orden: 5, code: "3Q0215", nombre: "Laboratori 205b", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0219", planta: "P2 - Ala Larga", fila: "bottom", orden: 6, code: "3Q0219", nombre: "Laboratori 207", tipo: "lab", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0222", planta: "P2 - Ala Larga", fila: "bottom", orden: 7, code: "3Q0222", nombre: "Laboratori 209", tipo: "lab", bomba: 4, verificado: false, notas: "" },

  // P1 ALA CURTA
  { id: "3Q0134", planta: "P1 - Ala Curta", fila: "top", orden: 1, code: "3Q0134", nombre: "Despatx 9", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0136", planta: "P1 - Ala Curta", fila: "top", orden: 2, code: "3Q0136", nombre: "Despatx 10", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0137", planta: "P1 - Ala Curta", fila: "top", orden: 3, code: "3Q0137", nombre: "Despatx 11", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0139", planta: "P1 - Ala Curta", fila: "top", orden: 4, code: "3Q0139", nombre: "Despatx 12", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0140", planta: "P1 - Ala Curta", fila: "top", orden: 5, code: "3Q0140", nombre: "Despatx 13", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0142", planta: "P1 - Ala Curta", fila: "top", orden: 6, code: "3Q0142", nombre: "Despatx 14", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0135", planta: "P1 - Ala Curta", fila: "bottom", orden: 1, code: "3Q0135", nombre: "Laboratori 4", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0138", planta: "P1 - Ala Curta", fila: "bottom", orden: 2, code: "3Q0138", nombre: "Laboratori 5", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0141", planta: "P1 - Ala Curta", fila: "bottom", orden: 3, code: "3Q0141", nombre: "Laboratori 6A", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0173", planta: "P1 - Ala Curta", fila: "bottom", orden: 4, code: "3Q0173", nombre: "Laboratori 6B", tipo: "lab", bomba: 1, verificado: false, notas: "" },
  { id: "3Q0145", planta: "P1 - Ala Curta", fila: "bottom", orden: 5, code: "3Q0145 / 3Q0176", nombre: "Espai Tècnic", tipo: "tech", bomba: 3, verificado: false, notas: "" },

  // P1 ALA LARGA
  { id: "3Q0110", planta: "P1 - Ala Larga", fila: "top", orden: 1, code: "3Q0110", nombre: "Sala Reunions 102", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0112", planta: "P1 - Ala Larga", fila: "top", orden: 2, code: "3Q0112", nombre: "Despatx 106", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0113", planta: "P1 - Ala Larga", fila: "top", orden: 3, code: "3Q0113", nombre: "Despatx 108", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0115", planta: "P1 - Ala Larga", fila: "top", orden: 4, code: "3Q0115", nombre: "Despatx 110", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0116", planta: "P1 - Ala Larga", fila: "top", orden: 5, code: "3Q0116", nombre: "Magatzem 112", tipo: "tech", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0122", planta: "P1 - Ala Larga", fila: "top", orden: 6, code: "3Q0122", nombre: "Sala Reunions 114", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0123", planta: "P1 - Ala Larga", fila: "top", orden: 7, code: "3Q0123", nombre: "Despatx 116", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0125", planta: "P1 - Ala Larga", fila: "top", orden: 8, code: "3Q0125", nombre: "Despatx 118", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0126", planta: "P1 - Ala Larga", fila: "top", orden: 9, code: "3Q0126", nombre: "Office 120", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0108", planta: "P1 - Ala Larga", fila: "bottom", orden: 1, code: "3Q0108", nombre: "Despatx Direcció", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0109", planta: "P1 - Ala Larga", fila: "bottom", orden: 2, code: "3Q0109", nombre: "Despatx Administració", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0111", planta: "P1 - Ala Larga", fila: "bottom", orden: 3, code: "3Q0111", nombre: "Sala Projectes 103", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0114", planta: "P1 - Ala Larga", fila: "bottom", orden: 4, code: "3Q0114", nombre: "Laboratori 105a", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0172", planta: "P1 - Ala Larga", fila: "bottom", orden: 5, code: "3Q0172", nombre: "Laboratori 105b", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0119", planta: "P1 - Ala Larga", fila: "bottom", orden: 6, code: "3Q0119", nombre: "Laboratori 105c", tipo: "lab", bomba: 6, verificado: false, notas: "" },
  { id: "3Q0121", planta: "P1 - Ala Larga", fila: "bottom", orden: 7, code: "3Q0121", nombre: "Laboratori 105d", tipo: "lab", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0118", planta: "P1 - Ala Larga", fila: "bottom", orden: 8, code: "3Q0118", nombre: "Arxiu", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0124", planta: "P1 - Ala Larga", fila: "bottom", orden: 9, code: "3Q0124", nombre: "Laboratori 109", tipo: "lab", bomba: 4, verificado: false, notas: "" },

  // PB ALA CURTA
  { id: "3Q0044", planta: "PB - Ala Curta", fila: "top", orden: 1, code: "3Q0044", nombre: "Sala de Compactes", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0045", planta: "PB - Ala Curta", fila: "top", orden: 2, code: "3Q0045", nombre: "Arxiu", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0047", planta: "PB - Ala Curta", fila: "top", orden: 3, code: "3Q0047", nombre: "Sala de Reunions", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0048", planta: "PB - Ala Curta", fila: "top", orden: 4, code: "3Q0048", nombre: "Sala de Reunions 4", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0049", planta: "PB - Ala Curta", fila: "top", orden: 5, code: "3Q0049", nombre: "Despatx 23", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0051", planta: "PB - Ala Curta", fila: "top", orden: 6, code: "3Q0051", nombre: "Despatx 25 CEVI", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0046", planta: "PB - Ala Curta", fila: "bottom", orden: 1, code: "3Q0046", nombre: "Despatx 20", tipo: "office", bomba: 2, verificado: false, notas: "" },
  { id: "3Q0050", planta: "PB - Ala Curta", fila: "bottom", orden: 2, code: "3Q0050", nombre: "Despatx 24", tipo: "office", bomba: 7, verificado: false, notas: "" },
  { id: "3Q0054", planta: "PB - Ala Curta", fila: "bottom", orden: 3, code: "3Q0054", nombre: "Espai Tècnic", tipo: "tech", bomba: 3, verificado: false, notas: "" },

  // PB ALA LARGA
  { id: "3Q0019", planta: "PB - Ala Larga", fila: "top", orden: 1, code: "3Q0019", nombre: "Registre", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0020", planta: "PB - Ala Larga", fila: "top", orden: 2, code: "3Q0020", nombre: "Sala de Reunions 3", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0023", planta: "PB - Ala Larga", fila: "top", orden: 3, code: "3Q0023", nombre: "Despatx 14", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0024", planta: "PB - Ala Larga", fila: "top", orden: 4, code: "3Q0024", nombre: "Sala de Reunions 2", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0027", planta: "PB - Ala Larga", fila: "top", orden: 5, code: "3Q0027", nombre: "Despatx 17", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0028", planta: "PB - Ala Larga", fila: "top", orden: 6, code: "3Q0028", nombre: "Magatzem 1", tipo: "tech", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0031", planta: "PB - Ala Larga", fila: "top", orden: 7, code: "3Q0031", nombre: "Sala de Reunions 1", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0034", planta: "PB - Ala Larga", fila: "top", orden: 8, code: "3Q0034", nombre: "Office", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0017", planta: "PB - Ala Larga", fila: "bottom", orden: 1, code: "3Q0017", nombre: "Despatx 10", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0018", planta: "PB - Ala Larga", fila: "bottom", orden: 2, code: "3Q0018", nombre: "Despatx 11", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0021", planta: "PB - Ala Larga", fila: "bottom", orden: 3, code: "3Q0021", nombre: "Despatx 12", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0022", planta: "PB - Ala Larga", fila: "bottom", orden: 4, code: "3Q0022", nombre: "Despatx 13", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0025", planta: "PB - Ala Larga", fila: "bottom", orden: 5, code: "3Q0025", nombre: "Despatx 15", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0026", planta: "PB - Ala Larga", fila: "bottom", orden: 6, code: "3Q0026", nombre: "Despatx 16", tipo: "office", bomba: 5, verificado: false, notas: "" },
  { id: "3Q0029", planta: "PB - Ala Larga", fila: "bottom", orden: 7, code: "3Q0029", nombre: "Despatx 18", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0030", planta: "PB - Ala Larga", fila: "bottom", orden: 8, code: "3Q0030", nombre: "Arxiu 1", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0032", planta: "PB - Ala Larga", fila: "bottom", orden: 9, code: "3Q0032", nombre: "Arxiu 2", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0033", planta: "PB - Ala Larga", fila: "bottom", orden: 10, code: "3Q0033", nombre: "Arxiu 3", tipo: "office", bomba: 4, verificado: false, notas: "" },
  { id: "3Q0037", planta: "PB - Ala Larga", fila: "bottom", orden: 11, code: "3Q0037", nombre: "Espai Tècnic", tipo: "tech", bomba: 3, verificado: false, notas: "" }
];

function mergeEspacios(stored) {
  if (!Array.isArray(stored) || stored.length === 0) return DEFAULT_ESPACIOS;
  const byId = new Map(DEFAULT_ESPACIOS.map(e => [e.id, { ...e }]));
  for (const item of stored) {
    if (!item || typeof item.id !== "string" || !byId.has(item.id)) continue;
    const base = byId.get(item.id);
    if (["planta", "fila", "code", "nombre", "tipo"].every(k => item[k] === undefined || typeof item[k] === "string")) {
      Object.assign(base, item, {
        orden: Number.isInteger(item.orden) ? item.orden : base.orden,
        bomba: Number.isInteger(item.bomba) && item.bomba >= 0 && item.bomba <= 9 ? item.bomba : base.bomba,
        verificado: Boolean(item.verificado),
        notas: typeof item.notas === "string" ? item.notas : "",
      });
    }
  }
  return [...byId.values()];
}

let espacios = mergeEspacios(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"));
let selectedId = null;

const floorSelect = document.getElementById("floorSelect");
const pumpFilter = document.getElementById("pumpFilter");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const topRow = document.getElementById("topRow");
const bottomRow = document.getElementById("bottomRow");
const planTitle = document.getElementById("planTitle");
const detailPanel = document.getElementById("detailPanel");
const pumpsBar = document.getElementById("pumpsBar");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(espacios));
  showToast("Guardado automáticamente");
}

function plantas() {
  return [...new Set(espacios.map(e => e.planta))];
}

function buildFloorOptions() {
  const current = floorSelect.value;
  floorSelect.innerHTML = "";
  plantas().forEach(p => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = "N5 · " + p;
    floorSelect.appendChild(opt);
  });
  if (plantas().includes(current)) floorSelect.value = current;
}

function renderPumpsBar(activePump = null) {
  pumpsBar.innerHTML = "";
  for (let i = 9; i >= 1; i--) {
    const div = document.createElement("div");
    div.className = "pump-indicator" + (activePump === i ? " highlight" : "");
    div.textContent = "B" + i;
    div.title = BOMBAS[i];
    div.onclick = () => {
      pumpFilter.value = String(i);
      renderPlan(floorSelect.value);
    };
    pumpsBar.appendChild(div);
  }
}

function selectSpace(espacio) {
  selectedId = espacio.id;
  document.querySelectorAll(".room").forEach(el => el.classList.remove("active"));
  const target = document.querySelector(`[data-id="${espacio.id}"]`);
  if (target) target.classList.add("active");

  const pumpOptions = Object.entries(BOMBAS).map(([num, label]) =>
    `<option value="${num}" ${Number(num) === espacio.bomba ? "selected" : ""}>${label}</option>`
  ).join("");

  detailPanel.innerHTML = `
    <div style="font-size:0.8rem; color:var(--accent);">${espacio.planta}</div>
    <h2 style="margin:4px 0 2px 0; font-size:1.25rem; color:#fff;">${espacio.nombre}</h2>
    <div style="color:var(--muted); font-size:0.85rem;">Código: <strong>${espacio.code}</strong></div>

    <div class="pump-box">
      <div style="font-size:0.75rem; text-transform:uppercase; color:#fca5a5;">Montante / Bomba Actual</div>
      <div class="pump-number">${espacio.bomba === 0 ? "SIN ASIGNAR" : "BOMBA " + espacio.bomba}</div>
      <div style="margin-top:4px; font-size:0.9rem; color:#fff;">${BOMBAS[espacio.bomba]}</div>
    </div>

    <div class="edit-form">
      <strong style="font-size:0.85rem; color:#fff;">Editar asignación en campo</strong>
      <label>
        Bomba de montante asignada:
        <select id="editPumpSelect">${pumpOptions}</select>
      </label>
      <label class="checkbox-row">
        <input type="checkbox" id="editVerified" ${espacio.verificado ? "checked" : ""} />
        <span>Verificado físicamente en obra</span>
      </label>
      <label>
        Notas / Ubicación llave de corte:
        <textarea id="editNotes" rows="3" placeholder="Ej: Llave en falso techo pasillo, comparte bajante con...">${espacio.notas || ""}</textarea>
      </label>
      <button class="primary" id="saveSpaceBtn">Guardar cambios</button>
    </div>
  `;

  document.getElementById("saveSpaceBtn").onclick = () => {
    espacio.bomba = Number(document.getElementById("editPumpSelect").value);
    espacio.verificado = document.getElementById("editVerified").checked;
    espacio.notas = document.getElementById("editNotes").value.trim();
    saveData();
    renderPlan(floorSelect.value);
    selectSpace(espacio);
  };

  renderPumpsBar(espacio.bomba);
}

function matchesFilter(espacio) {
  const f = pumpFilter.value;
  if (f === "all") return true;
  if (f === "unverified") return !espacio.verificado;
  return espacio.bomba === Number(f);
}

function renderPlan(planta) {
  planTitle.textContent = "N5Abe · " + planta;
  topRow.innerHTML = "";
  bottomRow.innerHTML = "";

  espacios
    .filter(e => e.planta === planta)
    .sort((a, b) => (a.orden ?? Infinity) - (b.orden ?? Infinity))
    .forEach(espacio => {
    const div = document.createElement("div");
    const visible = matchesFilter(espacio);
    div.className = `room ${espacio.tipo} ${espacio.id === selectedId ? "active" : ""} ${visible ? "" : "dimmed"}`;
    div.dataset.id = espacio.id;

    const tagClass = espacio.verificado ? "verified" : "unverified";
    const tagText = espacio.bomba === 0 ? "Sin asignar" : `B${espacio.bomba} ${espacio.verificado ? "✓" : "?"}`;

    div.innerHTML = `
      <div>
        <div class="room-code">${espacio.code}</div>
        <div class="room-name">${espacio.nombre}</div>
      </div>
      <div class="room-footer">
        <span class="room-pump-tag ${tagClass}">${tagText}</span>
        ${espacio.notas ? '<span title="Tiene notas" style="font-size:0.8rem;">📝</span>' : ''}
      </div>
    `;
    div.onclick = () => selectSpace(espacio);
    (espacio.fila === "top" ? topRow : bottomRow).appendChild(div);
  });
}

floorSelect.addEventListener("change", () => {
  renderPlan(floorSelect.value);
});

pumpFilter.addEventListener("change", () => {
  renderPlan(floorSelect.value);
});

function hideSearchResults() {
  searchResults.classList.remove("open");
  searchResults.innerHTML = "";
}

function gotoEspacio(espacio) {
  floorSelect.value = espacio.planta;
  renderPlan(espacio.planta);
  selectSpace(espacio);
}

function normalizeSearch(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\bdespachos?\b/g, "despatx")
    .replace(/\blaboratorios?\b/g, "laboratori")
    .replace(/\boficinas?\b/g, "office")
    .replace(/\s+/g, " ")
    .trim();
}

function searchMatches(q) {
  const nq = normalizeSearch(q);
  return espacios
    .filter(item => {
      const haystack = normalizeSearch(
        `${item.code} ${item.nombre} ${item.notas || ""} bomba ${item.bomba}`
      );
      return nq.split(" ").every(term => term === "" || haystack.includes(term));
    })
    .slice(0, 12);
}

function renderSearchResults(matches) {
  searchResults.innerHTML = "";
  if (matches.length === 0) {
    searchResults.innerHTML = '<div class="search-empty">Sin resultados para esa búsqueda.</div>';
  } else {
    matches.forEach(item => {
      const div = document.createElement("div");
      div.className = "search-result";
      div.innerHTML = `
        <div class="sr-main">
          <span class="sr-name">${item.nombre}</span>
          <span class="sr-bomba">${item.bomba === 0 ? "Sin bomba" : "B" + item.bomba}${item.verificado ? " ✓" : ""}</span>
        </div>
        <div class="sr-meta">
          <span>${item.code}</span>
          <span>${item.planta}</span>
          <span>${item.fila === "top" ? "Fila superior" : "Fila inferior"}</span>
        </div>
      `;
      div.onclick = () => {
        searchInput.value = "";
        hideSearchResults();
        gotoEspacio(item);
      };
      searchResults.appendChild(div);
    });
  }
  searchResults.classList.add("open");
}

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    hideSearchResults();
    return;
  }
  renderSearchResults(searchMatches(q));
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideSearchResults();
  } else if (e.key === "Enter") {
    const first = searchResults.querySelector(".search-result");
    if (first) first.click();
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) hideSearchResults();
});

// Exportar e Importar JSON
document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(espacios, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "montantes-n5-backup.json";
  a.click();
};

document.getElementById("importBtn").onclick = () => document.getElementById("importFile").click();
document.getElementById("importFile").onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if (Array.isArray(data) && data.length > 0) {
        espacios = mergeEspacios(data);
        saveData();
        buildFloorOptions();
        renderPlan(floorSelect.value);
        showToast("Datos importados correctamente");
      } else {
        alert("El archivo no contiene un array de espacios válido.");
      }
    } catch {
      alert("Archivo JSON no válido.");
    }
  };
  reader.readAsText(file);
};

buildFloorOptions();
renderPlan(plantas()[0] || "");
renderPumpsBar();

// PWA: service worker e instalación
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

const installBtn = document.getElementById("installBtn");
let deferredPrompt = null;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = "";
});

installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.style.display = "none";
    return;
  }
  if (isIOS) {
    alert("Para instalar en iPhone/iPad:\n1. Toca el botón Compartir (cuadrado con flecha).\n2. Elige \"Añadir a pantalla de inicio\".\n3. Toca \"Añadir\".");
  } else {
    alert("Tu navegador no permite instalar directamente.\nUsa el menú del navegador → \"Instalar app\" o \"Añadir a pantalla de inicio\".");
  }
});

if (isIOS && !isStandalone) {
  installBtn.style.display = "";
  installBtn.textContent = "⬇ Instalar app";
}
window.addEventListener("appinstalled", () => {
  installBtn.style.display = "none";
});
