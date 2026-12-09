"use strict";

const STAGE_LABELS = {
  pra: "Preprocessing",
  p1: "P1 · Tren indie per tahun",
  p2: "P2 · Genre",
  p3: "P3 · Harga dan fitur",
  p4: "P4 · Konsentrasi dan game hit"
};

const NODES = [
  { id: 0, widget: "File", label: "Data Mentah Steam", stage: "pra", col: 0, row: 8, desc: "Membaca steam_data_2021_2026.csv dari disk. Dari widget ini alur bercabang ke Data Table mentah, Unique, Column Statistics, dan Box Plot harga." },
  { id: 1, widget: "Data Table", label: "Data Mentah", stage: "pra", col: 1, row: 4, desc: "Menampilkan baris mentah apa adanya sebelum ada yang dibersihkan. Widget ini tidak mengubah data, widget ini hanya memperlihatkan isinya untuk pemeriksaan pertama." },
  { id: 2, widget: "Column Statistics", label: "Audit Kualitas", stage: "pra", col: 1, row: 12, desc: "Mengaudit kolom data mentah: nilai kosong, sebaran, dan ringkasan tiap variabel yang terbaca dari CSV." },
  { id: 3, widget: "Box Plot", label: "Cek Pencilan Harga", stage: "pra", col: 1, row: 15, desc: "Menggambar sebaran price untuk melihat pencilan harga sebelum Formula membuat kelompok_harga." },
  { id: 4, widget: "Unique", label: "Cek Duplikat appid", stage: "pra", col: 1, row: 8, desc: "Memeriksa appid yang muncul lebih dari satu kali. Tiebreaker First instance mempertahankan baris pertama untuk appid yang ganda." },
  { id: 5, widget: "Data Table", label: "Hasil Unique", stage: "pra", col: 2, row: 6, desc: "Menampilkan hasil Unique, supaya baris yang dibuang karena appid ganda bisa diperiksa." },
  { id: 6, widget: "Formula", label: "Standardisasi dan Kolom Turunan", stage: "pra", col: 2, row: 10, desc: "Menambahkan 26 kolom turunan: konstanta waktu dan status rilis, jenis aplikasi, tipe pengembang, kelompok harga, penanda fitur, log_rekomendasi, jumlah genre dan fitur, sebelas indikator genre, id_aplikasi, dan fitur_steam." },
  { id: 7, widget: "Select Rows", label: "Hapus Data Tidak Valid", stage: "pra", col: 3, row: 10, desc: "Hanya meloloskan baris yang berstatus Sudah rilis dan berjenis Game. Baris lain keluar lewat jalur Unmatched Data." },
  { id: 8, widget: "Data Table", label: "Baris yang Dikeluarkan", stage: "pra", col: 4, row: 8, desc: "Menampung baris yang dikeluarkan Select Rows. Daftar ini adalah jejak audit untuk baris yang tidak masuk data bersih." },
  { id: 9, widget: "Select Columns", label: "Atur Peran Kolom", stage: "pra", col: 4, row: 12, desc: "Mengatur kolom mana yang menjadi atribut dan meta sebelum data bersih dibaca widget berikutnya." },
  { id: 10, widget: "Data Table", label: "Data Bersih", stage: "pra", col: 5, row: 3, desc: "Menampilkan data bersih setelah Select Rows dan Select Columns selesai." },
  { id: 11, widget: "Column Statistics", label: "Validasi Data Bersih", stage: "pra", col: 5, row: 5, desc: "Memvalidasi data bersih. Kolom hasil Formula dan kolom asal diperiksa ulang sebelum disimpan." },
  { id: 12, widget: "Save Data", label: "data_bersih.csv", stage: "pra", col: 5, row: 7, desc: "Menyimpan hasil preprocessing sebagai data_bersih.csv di folder 02_data_bersih." },
  { id: 13, widget: "Pivot Table", label: "Tahun × Tipe Pengembang", stage: "p1", col: 5, row: 9, desc: "Menyilangkan tahun_rilis dan tipe_pengembang untuk seluruh game yang lolos preprocessing, sebelum subset indie diambil." },
  { id: 14, widget: "Select Rows", label: "Subset Game Indie", stage: "p1", col: 5, row: 12, desc: "Mengambil baris Indie saja, yaitu tipe_pengembang Indie. Jalur Matching Data terbagi ke Group By per tahun dan ke Select Rows 2021 sampai 2025." },
  { id: 15, widget: "Group By", label: "Ringkasan per Tahun", stage: "p1", col: 6, row: 6, desc: "Meringkas subset indie per tahun_rilis. Dua Bar Plot dan Data Table berikutnya membaca ringkasan ini." },
  { id: 16, widget: "Bar Plot", label: "Jumlah Rilis Indie per Tahun", stage: "p1", col: 7, row: 5, desc: "Menggambar jumlah rilis indie per tahun dari Group By P1." },
  { id: 17, widget: "Bar Plot", label: "Median Rekomendasi per Tahun", stage: "p1", col: 7, row: 6, desc: "Menggambar median recommendations per tahun dari Group By P1." },
  { id: 18, widget: "Data Table", label: "Tabel Tren", stage: "p1", col: 7, row: 7, desc: "Menampilkan tabel tren P1 yang sama dengan yang digambar dua Bar Plot sebelumnya." },
  { id: 19, widget: "Select Rows", label: "Indie Rilis 2021 sampai 2025", stage: "p1", col: 6, row: 12, desc: "Gerbang menuju P2, P3, dan P4. Select Rows ini mengambil Indie yang rilis 2021 sampai 2025, mengeluarkan tahun 2026, dan mengirim hasilnya ke sebelas widget berikutnya." },
  { id: 20, widget: "Distributions", label: "Bulan Rilis", stage: "p1", col: 7, row: 8, desc: "Menggambar distribusi bulan_rilis untuk subset indie 2021 sampai 2025." },
  { id: 21, widget: "Select Columns", label: "Indikator Genre", stage: "p2", col: 7, row: 9, desc: "Memilih sebelas indikator genre hasil Formula untuk dipecah oleh Melt." },
  { id: 22, widget: "Melt", label: "Pecah Genre", stage: "p2", col: 8, row: 9, desc: "Memecah indikator genre yang lebar menjadi baris panjang. Id_aplikasi tetap sebagai kunci, lalu genre dan indikator menjadi isinya." },
  { id: 23, widget: "Merge Data", label: "Tambah Rekomendasi", stage: "p2", col: 9, row: 9, desc: "Menggabungkan hasil Melt dengan subset indie 2021 sampai 2025 berdasarkan id_aplikasi, sehingga tiap baris genre membawa recommendations dan kolom lain dari game asalnya." },
  { id: 24, widget: "Group By", label: "Ringkasan per Genre", stage: "p2", col: 10, row: 9, desc: "Meringkas hasil Merge Data per genre, lalu dua Bar Plot dan Data Table P2 membaca ringkasan ini." },
  { id: 25, widget: "Bar Plot", label: "Median Rekomendasi per Genre", stage: "p2", col: 11, row: 8, desc: "Menggambar median recommendations untuk tiap genre dari Group By P2." },
  { id: 26, widget: "Bar Plot", label: "Jumlah Game per Genre", stage: "p2", col: 11, row: 9, desc: "Menggambar banyaknya game indie 2021 sampai 2025 untuk tiap genre dari Group By P2." },
  { id: 27, widget: "Data Table", label: "Tabel Genre", stage: "p2", col: 11, row: 10, desc: "Menampilkan tabel ringkasan per genre yang menjadi sumber dua Bar Plot P2." },
  { id: 28, widget: "Box Plot", label: "log Rekomendasi per Kelompok Harga", stage: "p3", col: 7, row: 10, desc: "Membandingkan log_rekomendasi antar kelompok_harga pada subset indie 2021 sampai 2025." },
  { id: 29, widget: "Group By", label: "Ringkasan per Kelompok Harga", stage: "p3", col: 7, row: 11, desc: "Merangkum subset indie per kelompok_harga, lalu Bar Plot berikutnya menggambar median recommendations tiap kelompok." },
  { id: 30, widget: "Bar Plot", label: "Median Rekomendasi per Kelompok Harga", stage: "p3", col: 8, row: 11, desc: "Menggambar median recommendations per kelompok_harga dari Group By P3." },
  { id: 31, widget: "Box Plot", label: "log Rekomendasi per Achievement", stage: "p3", col: 7, row: 12, desc: "Membandingkan log_rekomendasi antara game yang punya Steam Achievements dan yang tidak, lewat punya_achievement." },
  { id: 32, widget: "Pivot Table", label: "Achievement × Kelompok Harga", stage: "p3", col: 7, row: 13, desc: "Menyilangkan punya_achievement dan kelompok_harga, dengan recommendations sebagai nilai di dalam tabel." },
  { id: 33, widget: "Select Columns", label: "Variabel Numerik", stage: "p3", col: 7, row: 14, desc: "Memilih variabel numerik untuk Correlations: price, log_rekomendasi, jumlah_genre, jumlah_fitur, dan indikator genre, untuk dibandingkan dengan recommendations." },
  { id: 34, widget: "Correlations", label: "Spearman", stage: "p3", col: 8, row: 14, desc: "Menghitung korelasi Spearman antara recommendations dan variabel terpilih dari Select Columns P3." },
  { id: 35, widget: "Group By", label: "Konsentrasi Rekomendasi", stage: "p4", col: 7, row: 15, desc: "Menyusun ringkasan konsentrasi recommendations dari subset indie 2021 sampai 2025. Data Table berikutnya menampilkan tabel konsentrasi itu." },
  { id: 36, widget: "Data Table", label: "Tabel Konsentrasi", stage: "p4", col: 8, row: 15, desc: "Menampilkan tabel konsentrasi rekomendasi hasil Group By P4." },
  { id: 37, widget: "Scatter Plot", label: "Harga vs log Rekomendasi", stage: "p4", col: 7, row: 16, desc: "Menggambar price melawan log_rekomendasi, dengan warna dari kelompok_popularitas." },
  { id: 38, widget: "Select Rows", label: "Game Hit", stage: "p4", col: 7, row: 17, desc: "Mengambil game Hit saja, yaitu baris dengan kelompok_popularitas Hit, recommendations 5.000 atau lebih." },
  { id: 39, widget: "Data Table", label: "Daftar Game Hit", stage: "p4", col: 8, row: 17, desc: "Menampilkan daftar game Hit dari Select Rows P4." }
];

const LINKS = [
  [0, 1], [0, 4], [0, 2], [0, 3],
  [4, 5], [4, 6],
  [6, 7],
  [7, 8, "Unmatched Data"], [7, 9, "Matching Data"],
  [9, 10], [9, 11], [9, 12], [9, 13], [9, 14],
  [14, 15, "Matching Data"], [14, 19, "Matching Data"],
  [15, 16], [15, 17], [15, 18],
  [19, 20, "Matching Data"], [19, 21, "Matching Data"], [19, 23, "Extra Data"],
  [19, 28, "Matching Data"], [19, 29, "Matching Data"], [19, 31, "Matching Data"],
  [19, 32, "Matching Data"], [19, 33, "Matching Data"], [19, 35, "Matching Data"],
  [19, 37, "Matching Data"], [19, 38, "Matching Data"],
  [21, 22], [22, 23],
  [23, 24],
  [24, 25], [24, 26], [24, 27],
  [29, 30],
  [33, 34],
  [35, 36],
  [38, 39]
];

const byId = new Map(NODES.map((n) => [n.id, n]));
const incoming = new Map(NODES.map((n) => [n.id, []]));
const outgoing = new Map(NODES.map((n) => [n.id, []]));
for (const [from, to, channel] of LINKS) {
  outgoing.get(from).push({ id: to, channel: channel || null });
  incoming.get(to).push({ id: from, channel: channel || null });
}

const COL_STEP = 206;
const ROW_STEP = 80;
const NODE_W = 192;
const PAD = 16;

const scrollEl = document.getElementById("canvas-scroll");
const boxEl = document.getElementById("canvas-box");
const innerEl = document.getElementById("canvas-inner");

let canvasW = 0;
let canvasH = 0;
let scale = 1;
let selectedId = null;
let activeStage = "all";
let activeQuery = "";

const nodeEls = new Map();
const edgeEls = [];

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}

function renderMap() {
  const running = document.getElementById("canvas-loading");
  if (running) running.remove();

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("canvas-edges");
  svg.setAttribute("aria-hidden", "true");

  const placed = new Map();
  let maxX = 0;
  let maxY = 0;

  for (const node of NODES) {
    const x = PAD + node.col * COL_STEP;
    const y = PAD + node.row * ROW_STEP;
    placed.set(node.id, { x, y });

    const btn = makeEl("button", "canvas-node");
    btn.type = "button";
    btn.dataset.node = String(node.id);
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", node.widget + ": " + node.label);

    const meta = makeEl("span", "node-meta", node.id + " · " + STAGE_LABELS[node.stage].split("·")[0].trim());
    const widget = makeEl("span", "node-widget", node.widget);
    const label = makeEl("span", "node-label", node.label);
    btn.append(meta, widget, label);
    btn.style.left = x + "px";
    btn.style.top = y + "px";
    btn.addEventListener("click", () => selectNode(node.id, false));
    innerEl.appendChild(btn);
    nodeEls.set(node.id, btn);

    maxX = Math.max(maxX, x + NODE_W);
    maxY = Math.max(maxY, y + btn.offsetHeight);
  }

  canvasW = maxX + PAD;
  canvasH = maxY + PAD;
  svg.setAttribute("width", String(canvasW));
  svg.setAttribute("height", String(canvasH));
  svg.setAttribute("viewBox", "0 0 " + canvasW + " " + canvasH);
  innerEl.insertBefore(svg, innerEl.firstChild);

  for (const [from, to] of LINKS) {
    const a = placed.get(from);
    const b = placed.get(to);
    const aEl = nodeEls.get(from);
    const bEl = nodeEls.get(to);
    const x1 = a.x + NODE_W;
    const y1 = a.y + aEl.offsetHeight / 2;
    const x2 = b.x;
    const y2 = b.y + bEl.offsetHeight / 2;
    const bend = Math.max(48, (x2 - x1) / 2);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M " + x1 + " " + y1 + " C " + (x1 + bend) + " " + y1 + ", " + (x2 - bend) + " " + y2 + ", " + x2 + " " + y2);
    path.classList.add("edge");
    path.dataset.from = String(from);
    path.dataset.to = String(to);
    svg.appendChild(path);
    edgeEls.push(path);
  }
}

function applyScale() {
  // The box reserves scaled space so the scroll container follows the transform.
  innerEl.style.width = canvasW + "px";
  innerEl.style.height = canvasH + "px";
  innerEl.style.transform = "scale(" + scale + ")";
  boxEl.style.width = canvasW * scale + "px";
  boxEl.style.height = canvasH * scale + "px";
  document.getElementById("zoom-label").textContent = Math.round(scale * 100) + "%";
  document.getElementById("zoom-in").disabled = scale >= 1.6;
  document.getElementById("zoom-out").disabled = scale <= 0.3;
}

function fitScale() {
  const available = scrollEl.clientWidth - 4;
  return Math.min(1, Math.max(0.3, available / canvasW));
}

function initialScale() {
  // Keep nodes tappable on narrow screens; the map scrolls instead of shrinking to a thumbnail.
  if (scrollEl.clientWidth < 600) return 0.75;
  return Math.max(0.55, fitScale());
}

function buildLinkList(heading, items, emptyText) {
  const wrap = makeEl("div", "detail-links");
  wrap.appendChild(makeEl("h4", null, heading));
  const body = document.getElementById("detail-body");
  if (items.length === 0) {
    wrap.appendChild(makeEl("p", null, emptyText));
  } else {
    const ul = makeEl("ul");
    for (const item of items) {
      const target = byId.get(item.id);
      const li = makeEl("li");
      const btn = makeEl("button", "chip");
      btn.type = "button";
      btn.dataset.node = String(item.id);
      btn.setAttribute("aria-pressed", item.id === selectedId ? "true" : "false");
      btn.textContent = item.id + " · " + target.widget + (item.channel ? " (" + item.channel + ")" : "");
      btn.addEventListener("click", () => selectNode(item.id, false));
      li.appendChild(btn);
      ul.appendChild(li);
    }
    wrap.appendChild(ul);
  }
  body.appendChild(wrap);
}

function scrollCanvasToNode(node) {
  const x = (PAD + node.col * COL_STEP) * scale;
  const y = (PAD + node.row * ROW_STEP) * scale;
  scrollEl.scrollTo({ left: Math.max(0, x - 32), top: Math.max(0, y - 32), behavior: "auto" });
}

function selectNode(id, moveFocus) {
  const node = byId.get(id);
  if (!node) return;
  selectedId = id;

  for (const [nodeId, el] of nodeEls) {
    el.setAttribute("aria-pressed", nodeId === id ? "true" : "false");
  }
  document.querySelectorAll(".chip[data-node]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.node === String(id) ? "true" : "false");
  });
  for (const path of edgeEls) {
    const active = Number(path.dataset.from) === id || Number(path.dataset.to) === id;
    path.classList.toggle("is-active", active);
  }

  const title = document.getElementById("detail-title");
  title.textContent = node.widget + " " + node.id;

  const body = document.getElementById("detail-body");
  body.replaceChildren();
  const stageLine = makeEl("p", "detail-stage", STAGE_LABELS[node.stage]);
  const subtitle = makeEl("p", "detail-subtitle", node.label);
  const desc = makeEl("p", null, node.desc);
  body.append(stageLine, subtitle, desc);

  const ins = incoming.get(id);
  const outs = outgoing.get(id);
  buildLinkList(
    "Menerima data dari",
    ins,
    ins.length === 0 ? "Widget ini tidak menerima data dari widget lain." : ""
  );
  buildLinkList(
    "Mengirim data ke",
    outs,
    outs.length === 0 ? "Widget ini tidak mengirim data ke widget lain. Alurnya berhenti di sini." : ""
  );

  if (moveFocus) {
    document.getElementById("alur").scrollIntoView({ behavior: "auto", block: "start" });
    scrollCanvasToNode(node);
    title.focus({ preventScroll: true });
  }
}

function applyFilter() {
  let shown = 0;
  for (const node of NODES) {
    const stageOk = activeStage === "all" || node.stage === activeStage;
    const haystack = (node.widget + " " + node.label + " " + node.desc + " " + node.id).toLowerCase();
    const queryOk = activeQuery === "" || haystack.includes(activeQuery);
    const visible = stageOk && queryOk;
    if (visible) shown += 1;
    nodeEls.get(node.id).classList.toggle("is-dimmed", !visible);
  }
  document.getElementById("hasil-saring").textContent = shown + " widget ditampilkan";
  document.getElementById("filter-empty").hidden = shown !== 0;
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeStage = btn.dataset.stage;
    document.querySelectorAll(".filter-btn").forEach((other) => {
      other.setAttribute("aria-pressed", other === btn ? "true" : "false");
    });
    applyFilter();
  });
});

document.getElementById("cari-widget").addEventListener("input", (event) => {
  activeQuery = event.target.value.trim().toLowerCase();
  applyFilter();
});

document.querySelectorAll(".chip[data-node]").forEach((chip) => {
  chip.setAttribute("aria-pressed", "false");
  chip.addEventListener("click", () => selectNode(Number(chip.dataset.node), true));
});

document.getElementById("zoom-in").addEventListener("click", () => {
  scale = Math.min(1.6, scale * 1.2);
  applyScale();
});
document.getElementById("zoom-out").addEventListener("click", () => {
  scale = Math.max(0.3, scale / 1.2);
  applyScale();
});
document.getElementById("zoom-fit").addEventListener("click", () => {
  scale = fitScale();
  applyScale();
});

renderMap();
scale = initialScale();
applyScale();
applyFilter();
selectNode(0, false);
scrollCanvasToNode(byId.get(0));
