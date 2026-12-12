const $ = (id) => document.getElementById(id);

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.target === id));
  $('pageName').textContent = TITLES[id] || 'Dashboard';
  const isCalc = CALC.includes(id);
  if (isCalc) { $('calcMenu').classList.add('open'); $('calcToggle').setAttribute('aria-expanded', 'true'); }
  $('calcToggle').classList.toggle('has-active', isCalc);
  const fr = document.querySelector('#' + id + ' iframe.embed');
  if (fr && fr.contentWindow) fr.contentWindow.postMessage({ type: 'measure' }, '*');
  $('sidebar').classList.remove('open');
  $('mobileOverlay').classList.remove('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-target]').forEach(b => b.addEventListener('click', () => showPage(b.dataset.target)));
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => showPage(b.dataset.open)));
$('menuToggle').addEventListener('click', () => { $('sidebar').classList.toggle('open'); $('mobileOverlay').classList.toggle('show'); });
$('mobileOverlay').addEventListener('click', () => { $('sidebar').classList.remove('open'); $('mobileOverlay').classList.remove('show'); });

function parseIPv4(value) {
  const parts = String(value).trim().split('.');
  if (parts.length !== 4 || parts.some(p => !/^\d{1,3}$/.test(p) || Number(p) < 0 || Number(p) > 255)) throw new Error('Alamat IPv4 tidak valid. Masukkan empat oktet dengan nilai 0–255.');
  return parts.map(Number);
}
function ipToInt(o) { return (((o[0] * 256 + o[1]) * 256 + o[2]) * 256 + o[3]) >>> 0; }
function intToIp(n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }
function maskFromPrefix(p) { return p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0; }
function ipBinary(o) { return o.map(n => n.toString(2).padStart(8, '0')).join('.'); }
// input kosong = tidak valid (bukan dianggap 0)
function num(id) { const v = $(id).value.trim(); return v === '' ? NaN : Number(v); }
const fmt2 = n => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
function setError(id, msg) { $(id).textContent = msg || ''; }
function resultCards(target, items) {
  $(target).innerHTML = items.map(([label, value]) => `<div class="result-item"><small>${label}</small><b>${value}</b></div>`).join('');
}
function calcSubnet4() {
  setError('subError', '');
  try {
    const octets = parseIPv4($('subIp').value);
    const p = num('subPrefix');
    if (!Number.isInteger(p) || p < 0 || p > 32) throw new Error('Prefix harus berupa bilangan bulat dari 0 sampai 32.');
    const ip = ipToInt(octets), mask = maskFromPrefix(p), network = (ip & mask) >>> 0;
    const total = 2 ** (32 - p), broadcast = (network + total - 1) >>> 0;
    const usable = p <= 30 ? Math.max(total - 2, 0) : (p === 31 ? 2 : 1);
    const first = p <= 30 ? network + 1 : network;
    const last = p <= 30 ? broadcast - 1 : broadcast;
    const maskIp = intToIp(mask), wildcard = intToIp((~mask) >>> 0);
    resultCards('subResults', [
      ['Network address', intToIp(network)], ['Subnet mask', maskIp], ['Broadcast address', p <= 30 ? intToIp(broadcast) : 'Tidak ada'],
      ['First usable IP', intToIp(first)], ['Last usable IP', intToIp(last)], ['Total alamat IP', total.toLocaleString('id-ID')],
      ['Usable host', usable.toLocaleString('id-ID')], ['Wildcard mask', wildcard], ['Network bits', `${p} bit`],
      ['Host bits', `${32-p} bit`], ['Rentang alamat', `${intToIp(network)} – ${intToIp(broadcast)}`], ['IP dalam biner', ipBinary(octets)]
    ]);
  } catch (e) { $('subResults').innerHTML = ''; setError('subError', e.message); }
}
// ---- IPv6 ----
function parseIPv6(value) {
  let s = String(value).trim().split('%')[0].toLowerCase();
  const err = new Error('Alamat IPv6 tidak valid. Contoh: 2001:db8::1');
  if (!s.includes(':') || /[^0-9a-f:.]/.test(s)) throw err;
  if (s.includes('.')) {
    const i = s.lastIndexOf(':'), v4 = parseIPv4(s.slice(i + 1));
    s = s.slice(0, i + 1) + ((v4[0] << 8) | v4[1]).toString(16) + ':' + ((v4[2] << 8) | v4[3]).toString(16);
  }
  const dbl = s.split('::'); if (dbl.length > 2) throw err;
  const toG = x => x === '' ? [] : x.split(':');
  const head = toG(dbl[0]), tail = dbl.length === 2 ? toG(dbl[1]) : [];
  if (dbl.length === 1 && head.length !== 8) throw err;
  if (dbl.length === 2 && head.length + tail.length > 7) throw err;
  const g = dbl.length === 2 ? [...head, ...Array(8 - head.length - tail.length).fill('0'), ...tail] : head;
  if (g.some(x => !/^[0-9a-f]{1,4}$/.test(x))) throw err;
  return g.reduce((a, x) => (a << 16n) | BigInt('0x' + x), 0n);
}
function ipv6Groups(n) { return Array.from({ length: 8 }, (_, i) => Number((n >> BigInt(112 - 16 * i)) & 0xffffn)); }
function ipv6Full(n) { return ipv6Groups(n).map(x => x.toString(16).padStart(4, '0')).join(':'); }
function ipv6Short(n) {
  const g = ipv6Groups(n).map(x => x.toString(16));
  let best = -1, bl = 0;
  for (let i = 0; i < 8;) {
    if (g[i] === '0') { let j = i; while (j < 8 && g[j] === '0') j++; if (j - i > bl) { best = i; bl = j - i; } i = j; } else i++;
  }
  if (bl < 2) return g.join(':');
  return g.slice(0, best).join(':') + '::' + g.slice(best + bl).join(':');
}
function ipv6Type(n) {
  if (n === 0n) return 'Unspecified (::)';
  if (n === 1n) return 'Loopback (::1)';
  if ((n >> 96n) === 0x20010db8n) return 'Dokumentasi (2001:db8::/32)';
  if ((n >> 32n) === 0xffffn) return 'IPv4-mapped (::ffff:0:0/96)';
  if ((n >> 118n) === 0x3fan) return 'Link-local (fe80::/10)';
  if ((n >> 121n) === 0x7en) return 'Unique local / private (fc00::/7)';
  if ((n >> 120n) === 0xffn) return 'Multicast (ff00::/8)';
  if ((n >> 125n) === 1n) return 'Global unicast (2000::/3)';
  return 'Reserved / lainnya';
}
// ---- end IPv6 ----
function calcSubnet6() {
  setError('subError', '');
  try {
    const ip = parseIPv6($('subIp').value), p = num('subPrefix');
    if (!Number.isInteger(p) || p < 0 || p > 128) throw new Error('Prefix IPv6 harus berupa bilangan bulat dari 0 sampai 128.');
    const hostMask = (1n << BigInt(128 - p)) - 1n, all = (1n << 128n) - 1n;
    const network = ip & (all ^ hostMask), last = network | hostMask, fmt = n => n.toLocaleString('id-ID');
    const items = [
      ['Alamat (singkat)', ipv6Short(ip)], ['Alamat (lengkap)', ipv6Full(ip)], ['Jenis alamat', ipv6Type(ip)],
      ['Network address', `${ipv6Short(network)}/${p}`], ['Alamat pertama', ipv6Short(network)], ['Alamat terakhir', ipv6Short(last)],
      ['Total alamat IP', fmt(1n << BigInt(128 - p))], ['Network bits', `${p} bit`], ['Host bits', `${128 - p} bit`],
      ['Broadcast', 'Tidak ada (IPv6 memakai multicast)'], ['Rentang alamat', `${ipv6Short(network)} – ${ipv6Short(last)}`]
    ];
    if (p <= 64) items.push(['Jumlah subnet /64', fmt(1n << BigInt(64 - p))]);
    items.push(['IP dalam biner', ipv6Groups(ip).map(x => x.toString(2).padStart(16, '0')).join(':')]);
    resultCards('subResults', items);
  } catch (e) { $('subResults').innerHTML = ''; setError('subError', e.message); }
}
function calcSubnet() { if (String($('subIp').value).includes(':')) calcSubnet6(); else calcSubnet4(); }
let subVer = 4;
$('subIp').addEventListener('input', () => {
  const v = String($('subIp').value).includes(':') ? 6 : 4;
  if (v !== subVer) { subVer = v; $('subPrefix').value = v === 6 ? 64 : 24; }
});
$('calcSubnet').addEventListener('click', calcSubnet);
$('subIp').addEventListener('keydown', e => { if (e.key === 'Enter') calcSubnet(); });
$('subPrefix').addEventListener('keydown', e => { if (e.key === 'Enter') calcSubnet(); });

function prefixMask(p) { return intToIp(maskFromPrefix(p)); }
function prefixRows() {
  const q = $('prefixSearch').value.trim().toLowerCase();
  const rows = [];
  for (let p = 0; p <= 32; p++) {
    const total = 2 ** (32-p), usable = p <= 30 ? Math.max(total-2, 0) : p === 31 ? 2 : 1;
    const row = { p, mask: prefixMask(p), total, usable };
    const line = `/${p} ${row.mask} ${total} ${usable} ${total.toLocaleString('id-ID')} ${usable.toLocaleString('id-ID')}`.toLowerCase();
    if (!q || line.includes(q)) rows.push(row);
  }
  $('prefixBody').innerHTML = rows.map(r => `<tr><td>/${r.p}</td><td>${r.mask}</td><td>${r.total.toLocaleString('id-ID')}</td><td>${r.usable.toLocaleString('id-ID')}</td></tr>`).join('') || '<tr><td colspan="4">Data tidak ditemukan.</td></tr>';
}
$('prefixSearch').addEventListener('input', prefixRows);

const DIG = '0123456789abcdefghijklmnopqrstuvwxyz', LIM = 1n << 128n;
function parseBase(str, base) {
  const t = str.replace(/[\s_]/g, '').toLowerCase();
  if (!t) return null;
  let n = 0n; const b = BigInt(base);
  for (const ch of t) {
    const d = DIG.indexOf(ch);
    if (d < 0 || d >= base) throw new Error(`Karakter "${ch}" tidak valid untuk basis ${base}.`);
    n = n * b + BigInt(d);
    if (n >= LIM) throw new Error('Angka terlalu besar (maksimal 128 bit).');
  }
  return n;
}
function fmtBase(n, base) {
  let t = n.toString(base).toUpperCase();
  if (base === 2) t = t.padStart(Math.ceil(t.length / 8) * 8, '0');
  return t;
}
function convBase(src) {
  const dst = src === 'A' ? 'B' : 'A';
  setError('binError', '');
  try {
    const n = parseBase($('val' + src).value, Number($('base' + src).value));
    $('val' + dst).value = n === null ? '' : fmtBase(n, Number($('base' + dst).value));
  } catch (e) { $('val' + dst).value = ''; setError('binError', e.message); }
}
$('valA').addEventListener('input', () => convBase('A'));
$('valB').addEventListener('input', () => convBase('B'));
$('baseA').addEventListener('change', () => convBase($('valB').value.trim() ? 'B' : 'A'));
$('baseB').addEventListener('change', () => convBase($('valA').value.trim() ? 'A' : 'B'));
convBase('A');

function convIp() {
  const v = $('ipBinaryInput').value.trim(), m = $('ipBase').value;
  try {
    if (v.includes(':')) {
      const n = parseIPv6(v), g = ipv6Groups(n);
      const f = { bin: x => x.toString(2).padStart(16, '0'), oct: x => x.toString(8).padStart(6, '0'), hex: x => x.toString(16).toUpperCase().padStart(4, '0') };
      $('ipBinaryOutput').textContent = m === 'dec' ? n.toString() : g.map(f[m]).join(':');
    } else {
      const o = parseIPv4(v);
      const f = { bin: n => n.toString(2).padStart(8, '0'), oct: n => n.toString(8).padStart(3, '0'), hex: n => n.toString(16).toUpperCase().padStart(2, '0') };
      $('ipBinaryOutput').textContent = m === 'dec' ? String(ipToInt(o)) : o.map(f[m]).join('.');
    }
  } catch (e) { $('ipBinaryOutput').textContent = e.message; }
}
$('ipBinaryInput').addEventListener('input', convIp);
$('ipBase').addEventListener('change', convIp);
convIp();

function calcVlsm() {
  setError('vlsmError', ''); $('vlsmTable').innerHTML = '';
  try {
    const octets = parseIPv4($('vlsmNetwork').value);
    const parentPrefix = num('vlsmPrefix');
    if (!Number.isInteger(parentPrefix) || parentPrefix < 0 || parentPrefix > 32) throw new Error('Prefix utama harus 0 sampai 32.');
    const parentMask = maskFromPrefix(parentPrefix);
    const parentNetwork = (ipToInt(octets) & parentMask) >>> 0;
    const parentSize = 2 ** (32-parentPrefix);
    const raw = $('vlsmHosts').value.split(',').map(s => s.trim()).filter(Boolean).map(s => /^\d+$/.test(s) ? Number(s) : NaN);
    if (!raw.length || raw.some(n => !Number.isInteger(n) || n < 1)) throw new Error('Kebutuhan host harus berupa angka bulat lebih dari 0, pisahkan dengan koma.');
    const needs = raw.sort((a,b) => b-a).map(hosts => {
      // subnet LAN paling kecil /30: rumus 2^h - 2 >= kebutuhan host
      let prefix = 30;
      while (prefix > 0 && 2 ** (32-prefix) - 2 < hosts) prefix--;
      const size = 2 ** (32-prefix);
      if (size - 2 < hosts) throw new Error('Kebutuhan host melebihi kapasitas IPv4.');
      return { hosts, prefix, size };
    });
    let cursor = parentNetwork;
    const rows = [];
    for (const item of needs) {
      cursor = Math.ceil(cursor / item.size) * item.size;
      if (cursor + item.size > parentNetwork + parentSize) throw new Error(`Alamat pada jaringan utama /${parentPrefix} tidak cukup untuk semua kebutuhan host.`);
      const network = cursor, broadcast = cursor + item.size - 1;
      const first = network + 1, last = broadcast - 1;
      rows.push(`<tr><td>${item.hosts}</td><td>/${item.prefix}</td><td>${intToIp(network)}</td><td>${intToIp(first)}</td><td>${intToIp(last)}</td><td>${intToIp(broadcast)}</td><td>${item.size}</td></tr>`);
      cursor += item.size;
    }
    $('vlsmTable').innerHTML = `<table><thead><tr><th>Host diminta</th><th>Prefix</th><th>Network</th><th>First host</th><th>Last host</th><th>Broadcast</th><th>Total IP</th></tr></thead><tbody>${rows.join('')}</tbody></table>`
      + (parentNetwork !== ipToInt(octets) ? `<p class="table-note"><span>Network utama disesuaikan menjadi:</span> ${intToIp(parentNetwork)}/${parentPrefix}</p>` : '');
  } catch (e) { setError('vlsmError', e.message); }
}
$('calcVlsm').addEventListener('click', calcVlsm);
['vlsmNetwork', 'vlsmPrefix', 'vlsmHosts'].forEach(id => $(id).addEventListener('input', calcVlsm));

//bandwidth//


// ===== KALKULATOR BANDWIDTH =====

function calcBandwidth() {
  const size = Number($('fileSize').value);
  const speed = Number($('netSpeed').value);

  const fileFactor = {
    KB: 1e3,
    MB: 1e6,
    GB: 1e9
  }[$('fileUnit').value];

  const speedFactor = {
    Kbps: 1e3,
    Mbps: 1e6,
    Gbps: 1e9
  }[$('speedUnit').value];

  if (
    !Number.isFinite(size) || size <= 0 ||
    !Number.isFinite(speed) || speed <= 0
  ) {
    $('bandwidthResult').textContent =
      'Ukuran file dan kecepatan harus lebih dari 0.';
    return;
  }

  // Rumus waktu transfer yang benar
  const seconds = (size * fileFactor * 8) /
                  (speed * speedFactor);

  // satuan dipilih setelah pembulatan, agar tidak muncul "60 detik" / "60 menit"
  const dec = n => n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  let human;
  if (seconds < 0.005) {
    human = '< 0,01 detik';
  } else if (Math.round(seconds * 100) < 6000) {
    human = `${dec(seconds)} detik`;
  } else if (Math.round(seconds / 60 * 100) < 6000) {
    human = `${dec(seconds / 60)} menit`;
  } else {
    const total = Math.round(seconds / 60);
    human = `${Math.floor(total / 60).toLocaleString('id-ID')} jam ${total % 60} menit`;
  }

  $('bandwidthResult').innerHTML =
    `Estimasi waktu transfer: <b>${human}</b>
    <br><small>Kecepatan teoritis tanpa memperhitungkan overhead jaringan.</small>`;
}

// Tombol hitung
$('calcBandwidth').addEventListener('click', calcBandwidth);

// Perbarui otomatis ketika angka berubah
['fileSize', 'netSpeed'].forEach(id => {
  $(id).addEventListener('input', calcBandwidth);
});

// Perbarui otomatis ketika satuan berubah
['fileUnit', 'speedUnit'].forEach(id => {
  $(id).addEventListener('change', calcBandwidth);
});

// Hitung saat halaman pertama dibuka
calcBandwidth();





function calcCable() {
  const length = num('cableLength'), reserve = num('cableReserve'), box = num('boxLength');
  if (![length, reserve, box].every(Number.isFinite) || length < 0 || reserve < 0 || reserve > 1000 || box <= 0) { $('cableResult').innerHTML = '<div class="error-msg">Periksa input. Panjang dan cadangan tidak boleh negatif; panjang box harus lebih dari 0.</div>'; return; }
  // dibulatkan 6 desimal supaya 100 m + 10% = 110 m, bukan 110,00000000000001
  const total = Math.round(length * (100 + reserve) / 100 * 1e6) / 1e6, boxes = Math.ceil(total / box - 1e-9);
  resultCards('cableResult', [['Panjang jalur', `${fmt2(length)} m`], ['Cadangan', `${fmt2(total - length)} m`], ['Total kebutuhan', `${fmt2(total)} m`], ['Panjang per box', `${fmt2(box)} m`], ['Jumlah box', `${boxes} box`], ['Sisa perkiraan', `${fmt2(Math.max(boxes * box - total, 0))} m`]]);
}
$('calcCable').addEventListener('click', calcCable);
['cableLength', 'cableReserve', 'boxLength'].forEach(id => $(id).addEventListener('input', calcCable));

function checkIp4() {
  try {
    const o = parseIPv4($('infoIp').value), first = o[0];
    let type = 'Public / bukan rentang private standar';
    if (first === 10 || (first === 172 && o[1] >= 16 && o[1] <= 31) || (first === 192 && o[1] === 168)) type = 'Private';
    if (first === 100 && o[1] >= 64 && o[1] <= 127) type = 'Shared / CGNAT';
    const net24 = o.slice(0, 3).join('.');
    if (['192.0.2', '198.51.100', '203.0.113'].includes(net24)) type = 'Dokumentasi';
    if (first === 198 && (o[1] === 18 || o[1] === 19)) type = 'Benchmarking';
    if (first === 127) type = 'Loopback';
    if (first === 169 && o[1] === 254) type = 'Link-local';
    if (first >= 224 && first <= 239) type = 'Multicast';
    if (first === 0) type = 'Current network / reserved';
    if (first >= 240) type = 'Reserved / experimental';
    if (o.join('.') === '255.255.255.255') type = 'Broadcast terbatas';
    const klass = first < 128 ? 'A' : first < 192 ? 'B' : first < 224 ? 'C' : first < 240 ? 'D' : 'E';
    resultCards('ipInfoResult', [['Alamat IP', o.join('.')], ['Format', 'IPv4 valid'], ['Kategori', type], ['Kelas historis', `Class ${klass}`], ['Biner', ipBinary(o)], ['Oktet pertama', first]]);
  } catch (e) { $('ipInfoResult').innerHTML = `<div class="error-msg">${e.message}</div>`; }
}
function checkIp6() {
  try {
    const n = parseIPv6($('infoIp').value), g = ipv6Groups(n), t = ipv6Type(n);
    const scope = t.startsWith('Global') ? 'Internet publik (dapat di-route)' : t.startsWith('Link') ? 'Hanya satu link jaringan' : t.startsWith('Unique') ? 'Jaringan privat / internal' : (t.startsWith('Loopback') || t.startsWith('Unspec')) ? 'Host lokal' : t.startsWith('Multicast') ? 'Grup multicast' : t.startsWith('Dokumentasi') ? 'Hanya untuk contoh / dokumentasi' : '-';
    resultCards('ipInfoResult', [['Alamat (singkat)', ipv6Short(n)], ['Alamat (lengkap)', ipv6Full(n)], ['Format', 'IPv6 valid'], ['Kategori', t], ['Cakupan', scope], ['Grup pertama (hextet)', g[0].toString(16).padStart(4, '0')], ['Biner', g.map(x => x.toString(2).padStart(16, '0')).join(':')]]);
  } catch (e) { $('ipInfoResult').innerHTML = `<div class="error-msg">${e.message}</div>`; }
}
function checkIp() { if (String($('infoIp').value).includes(':')) checkIp6(); else checkIp4(); }
$('checkIp').addEventListener('click', checkIp);
$('infoIp').addEventListener('input', checkIp);
['subIp', 'subPrefix'].forEach(id => $(id).addEventListener('input', calcSubnet));
$('infoIp').addEventListener('keydown', e => { if (e.key === 'Enter') checkIp(); });

const unitBytes = { bit: 1/8, Byte: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 };
function convertUnit() {
  const value = num('convertValue'), from = $('convertFrom').value, to = $('convertTo').value;
  if (!Number.isFinite(value) || value < 0) { $('convertResult').textContent = 'Masukkan angka nol atau lebih.'; return; }
  const result = value * unitBytes[from] / unitBytes[to];
  const f = n => n.toLocaleString('id-ID', { maximumSignificantDigits: 15 });
  $('convertResult').textContent = `${f(value)} ${from} = ${f(result)} ${to}`;
}
$('doConvert').addEventListener('click', convertUnit);
['convertValue', 'convertFrom', 'convertTo'].forEach(id => $(id).addEventListener('input', convertUnit));

// Initial values
calcSubnet();
prefixRows();
$('calcVlsm').click();
$('calcCable').click();
$('checkIp').click();
$('doConvert').click();

// ===== Menu grup, tema, iframe, komentar =====
const CALC = ['subnet','prefix','binary','vlsm','bandwidth','cable','ipinfo','convert'];
const TITLES = { dashboard:'Dashboard', subnet:'IP & Subnetting', prefix:'Tabel Prefix', binary:'Biner, Desimal & dll', vlsm:'VLSM', bandwidth:'Bandwidth', cable:'Kabel Jaringan', ipinfo:'Informasi IP', convert:'Konversi Satuan', informasi:'Informasi', tes:'Tes', komentar:'Komentar', settings:'Pengaturan' };
$('calcToggle').addEventListener('click', () => {
  const open = $('calcMenu').classList.toggle('open');
  $('calcToggle').setAttribute('aria-expanded', open);
});

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('netcal-theme', t); } catch (e) {}
  document.querySelectorAll('iframe.embed').forEach(f => f.contentWindow && f.contentWindow.postMessage({ type: 'theme', theme: t }, '*'));
}
document.querySelectorAll('input[name="theme"]').forEach(r => { r.checked = r.value === (document.documentElement.dataset.theme || 'light'); r.addEventListener('change', () => applyTheme(r.value)); });
document.querySelectorAll('iframe.embed').forEach(f => f.addEventListener('load', () => f.contentWindow.postMessage({ type: 'theme', theme: document.documentElement.dataset.theme || 'light' }, '*')));
window.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'height') document.querySelectorAll('iframe.embed').forEach(f => { if (f.contentWindow === e.source) f.style.height = d.height + 'px'; });
  if (d.type === 'scrollTop') window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Komentar ----
// Isi dengan URL Web App Google Apps Script (lihat apps-script.gs). Kosong = mode demo (localStorage).
const COMMENT_API = 'https://script.google.com/macros/s/AKfycbxhUdfhPqFqEOzBcfP689Tnkp0ap4RC5M6_zrhJL8UM9I-P0rc8Vk4hNsMVzXZc7l0crQ/exec';
const CKEY = 'netcal-comments';
let cFoto = '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
function ago(t) {
  const s = (Date.now() - new Date(t)) / 1000;
  if (!(s >= 60)) return 'baru saja';
  if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
  if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
  return Math.floor(s / 86400) + ' hari lalu';
}
function cMsg(m, ok) { $('cMsg').textContent = m; $('cMsg').classList.toggle('ok', !!ok); }
function renderComments(a) {
  $('cCount').textContent = a.length;
  $('cList').innerHTML = a.map(c => `<div class="c-item"><div class="c-ava">${c.foto && /^data:image\//.test(c.foto) ? `<img src="${esc(c.foto)}" alt="">` : '👤'}</div><div class="c-body"><div class="c-top"><b>${esc(c.nama)}</b><small>${ago(c.waktu)}</small></div><p>${esc(c.komentar)}</p></div></div>`).join('') || '<p class="c-empty">Belum ada komentar.</p>';
}
async function loadComments() {
  if (COMMENT_API) {
    try { const d = await (await fetch(COMMENT_API)).json(); if (!Array.isArray(d)) throw new Error('format'); renderComments(d); }
    catch (e) { $('cList').innerHTML = '<p class="c-empty">Gagal memuat komentar.</p>'; }
  } else {
    $('cNote').hidden = false;
    let a = []; try { a = JSON.parse(localStorage.getItem(CKEY) || '[]'); } catch (e) {}
    renderComments(a);
  }
}
$('cFile').addEventListener('change', () => {
  const f = $('cFile').files[0]; cFoto = ''; cMsg('');
  $('cFileLabel').textContent = 'Pilih Foto Profil';
  if (!f) return;
  if (!f.type.startsWith('image/')) { cMsg('File harus berupa gambar.'); $('cFile').value = ''; return; }
  if (f.size > 5 * 1024 * 1024) { cMsg('Ukuran file maksimal 5 MB.'); $('cFile').value = ''; return; }
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = c.height = 96;
    const m = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 96, 96);
    cFoto = c.toDataURL('image/jpeg', .8); URL.revokeObjectURL(url); $('cFileLabel').textContent = f.name;
  };
  img.src = url;
});
$('cSend').addEventListener('click', async () => {
  const nama = $('cName').value.trim(), komentar = $('cText').value.trim();
  if (!nama || !komentar) { cMsg('Nama dan komentar wajib diisi.'); return; }
  const item = { nama, komentar, foto: cFoto, waktu: new Date().toISOString() };
  $('cSend').disabled = true; cMsg('Mengirim...', true);
  try {
    if (COMMENT_API) {
      const j = await (await fetch(COMMENT_API, { method: 'POST', body: JSON.stringify(item) })).json();
      if (!j.ok) throw new Error('gagal');
    } else {
      let a = []; try { a = JSON.parse(localStorage.getItem(CKEY) || '[]'); } catch (e) {}
      a.unshift(item); localStorage.setItem(CKEY, JSON.stringify(a.slice(0, 100)));
    }
    $('cText').value = ''; $('cFile').value = ''; cFoto = ''; $('cFileLabel').textContent = 'Pilih Foto Profil';
    cMsg('Komentar terkirim.', true); await loadComments();
  } catch (e) { cMsg('Gagal mengirim komentar. Coba lagi.'); }
  $('cSend').disabled = false;
});
loadComments();


/* ===== v3: background jaringan + efek ketik ===== */
(() => {
  const kurangGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- efek ketik pada judul dashboard (diulang setiap membuka Dashboard) --- */
  const BARIS = ['Hitung jaringan.', 'Lebih cepat & tepat.'];
  const tr = s => (window.Bahasa ? Bahasa.t(s) : s);
  const h = document.getElementById('heroTitle');
  let timer;
  function ketikHero(ulang) {
    if (!h) return;
    clearTimeout(timer);
    const hero = h.closest('.hero'), baris = BARIS.map(tr);
    h.classList.remove('done'); if (!ulang) hero.classList.remove('done', 'show');   // ulang = true: paragraf & tombol tetap tampil
    h.setAttribute('aria-label', baris.join(' ')); h.textContent = '';
    const bagian = baris.map((t, i) => {
      const w = document.createElement(i ? 'em' : 'span'); w.setAttribute('aria-hidden', 'true');
      const a = document.createElement('span'); a.className = 'typed';
      const b = document.createElement('span'); b.className = 'rest'; b.textContent = t;
      w.append(a, b); h.append(w); if (!i) h.append(document.createElement('br'));
      return { a, b, t };
    });
    if (kurangGerak) { bagian.forEach(p => { p.a.textContent = p.t; p.b.textContent = ''; }); return; }
    hero.classList.add('fx');
    // paragraf & tombol langsung muncul (animasi fade-in), tanpa menunggu ketikan judul selesai
    if (!ulang) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('show', 'done')));
    let i = 0, n = 0;
    (function ketik() {
      const p = bagian[i];
      if (n < p.t.length) { n++; p.a.textContent = p.t.slice(0, n); p.b.textContent = p.t.slice(n); timer = setTimeout(ketik, 55); }
      else if (i < bagian.length - 1) { p.a.style.boxShadow = 'none'; p.a.style.animation = 'none'; i++; n = 0; timer = setTimeout(ketik, 300); }
      else {
        // selesai mengetik: garis kursor TETAP ada & berkedip 7 kali, lalu mengetik ulang dari awal
        p.a.style.animation = 'none'; void p.a.offsetWidth;
        p.a.style.animation = 'caret .8s steps(1) 7';
        timer = setTimeout(() => { if (document.getElementById('dashboard').classList.contains('active')) ketikHero(true); }, 7 * 800);
      }
    })();
  }
  if (h) {
    timer = setTimeout(ketikHero, 250);
    new MutationObserver(() => { if (document.getElementById('dashboard').classList.contains('active')) ketikHero(); })
      .observe(document.getElementById('dashboard'), { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('bahasa', () => ketikHero());
  }

  /* --- background jaringan (titik & garis) --- */
  const canvas = document.getElementById('jaringan');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const CFG = { jumlah: 90, jarak: 140, kecepatan: .35, radiusMouse: 180, ukuran: [1, 2.6] };
  const TEMA = {
    dark:  { titik: ['#cfe4ff', '#6fb1ff', '#ffffff'], garis: [70, 150, 255], glow: '#4d9bff', blur: 10, kursor: '255,255,255' },
    light: { titik: ['#1e40af', '#3b82f6', '#0ea5e9'], garis: [59, 110, 220], glow: '#3b82f6', blur: 5, kursor: '30,64,175' }
  };
  const tema = () => TEMA[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
  const acak = (a, b) => a + Math.random() * (b - a);
  let w = 0, h2 = 0, titik = [], frame;
  const mouse = { x: null, y: null };

  function ukur() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    if (nw === w && Math.abs(nh - h2) < 150) return;   // abaikan perubahan kecil (address bar HP)
    w = nw; h2 = nh;
    canvas.width = w * dpr; canvas.height = h2 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const jml = Math.round(CFG.jumlah * Math.min(1, (w * h2) / (1280 * 720)) + 25);
    titik = Array.from({ length: jml }, () => ({
      x: Math.random() * w, y: Math.random() * h2,
      vx: acak(-1, 1) * CFG.kecepatan, vy: acak(-1, 1) * CFG.kecepatan,
      r: acak(CFG.ukuran[0], CFG.ukuran[1]), c: Math.floor(Math.random() * 3)
    }));
  }

  function gambar() {
    const T = tema(), [R, G, B] = T.garis, j2 = CFG.jarak ** 2;
    ctx.clearRect(0, 0, w, h2);
    for (let i = 0; i < titik.length; i++) {
      const a = titik[i];
      for (let j = i + 1; j < titik.length; j++) {
        const b = titik[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < j2) {
          ctx.strokeStyle = `rgba(${R},${G},${B},${(1 - d2 / j2) * .55})`;
          ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (mouse.x !== null) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < CFG.radiusMouse) {
          ctx.strokeStyle = `rgba(${T.kursor},${(1 - d / CFG.radiusMouse) * .7})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    ctx.shadowColor = T.glow; ctx.shadowBlur = T.blur;
    for (const p of titik) { ctx.fillStyle = T.titik[p.c]; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill(); }
    ctx.shadowBlur = 0;
  }

  function gerak() {
    for (const p of titik) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h2) p.vy *= -1;
      if (mouse.x !== null) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 90 && d > 0) { p.x += dx / d * .8; p.y += dy / d * .8; }
      }
    }
  }

  const loop = () => { gerak(); gambar(); frame = requestAnimationFrame(loop); };
  addEventListener('resize', () => { ukur(); if (kurangGerak) gambar(); });
  addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, { passive: true });
  addEventListener('mouseout', () => { mouse.x = mouse.y = null; });
  addEventListener('touchend', () => { mouse.x = mouse.y = null; });
  document.addEventListener('visibilitychange', () => { if (kurangGerak) return; document.hidden ? cancelAnimationFrame(frame) : loop(); });
  ukur();
  kurangGerak ? gambar() : loop();
})();


/* ===== v4: dropdown kaca + sinkron bahasa ke iframe ===== */
(() => {
  let aktif = null; const sync = [];
  const tutup = () => { if (aktif) { aktif.list.remove(); aktif.btn.setAttribute('aria-expanded', 'false'); aktif = null; } };
  function buat(sel) {
    const wrap = document.createElement('div');
    wrap.className = 'dd' + (sel.classList.contains('base-select') ? ' pill' : '');
    sel.parentNode.insertBefore(wrap, sel);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'dd-btn'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', sel.getAttribute('aria-label') || '');
    if (!btn.getAttribute('aria-label')) btn.removeAttribute('aria-label');
    wrap.append(sel, btn); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const lbl = () => { const o = sel.options[sel.selectedIndex]; btn.textContent = o ? o.text : ''; };
    lbl(); sync.push(lbl); sel.addEventListener('change', lbl);
    const pilih = i => { sel.selectedIndex = i; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); lbl(); };
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (aktif && aktif.btn === btn) return tutup();
      tutup();
      const list = document.createElement('div'); list.className = 'dd-list'; list.setAttribute('role', 'listbox');
      [...sel.options].forEach((o, i) => {
        const d = document.createElement('div'); d.className = 'dd-opt'; d.setAttribute('role', 'option');
        d.setAttribute('aria-selected', i === sel.selectedIndex); d.textContent = o.text;
        d.addEventListener('click', () => { pilih(i); tutup(); btn.focus(); });
        list.append(d);
      });
      document.body.append(list);
      const r = btn.getBoundingClientRect();
      list.style.minWidth = r.width + 'px'; list.classList.add('open');
      const lh = list.offsetHeight, lw = list.offsetWidth;
      list.style.left = Math.max(8, Math.min(r.left, innerWidth - lw - 8)) + 'px';
      list.style.top = (r.bottom + lh + 8 > innerHeight && r.top > lh + 8 ? r.top - lh - 6 : r.bottom + 6) + 'px';
      btn.setAttribute('aria-expanded', 'true'); aktif = { list, btn };
    });
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && sel.selectedIndex < sel.options.length - 1) { e.preventDefault(); pilih(sel.selectedIndex + 1); }
      if (e.key === 'ArrowUp' && sel.selectedIndex > 0) { e.preventDefault(); pilih(sel.selectedIndex - 1); }
    });
  }
  document.querySelectorAll('select').forEach(buat);
  document.addEventListener('bahasa', () => sync.forEach(f => f()));
  ['input', 'click'].forEach(ev => document.addEventListener(ev, () => setTimeout(() => sync.forEach(f => f()), 0)));
  document.addEventListener('click', tutup);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  addEventListener('resize', tutup);
  addEventListener('scroll', e => { if (aktif && !aktif.list.contains(e.target)) tutup(); }, true);

  const kirim = f => f.contentWindow && window.Bahasa && f.contentWindow.postMessage({ type: 'lang', lang: Bahasa.lang() }, '*');
  document.addEventListener('bahasa', () => document.querySelectorAll('iframe.embed').forEach(kirim));
  document.querySelectorAll('iframe.embed').forEach(f => f.addEventListener('load', () => kirim(f)));
})();
