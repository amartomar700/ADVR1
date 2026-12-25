/**
 * AD Music PWA — Complete Clean Engine v7.2.0
 * Includes: Music (Drive/Cloud), 36 Live FM Radio, Podcast Drive Folder Sync,
 * Offline IndexedDB Cache, 10-Band EQ + Acoustic FX + Rotary Knobs,
 * Auto-DJ Smart Queue, 360° Visualizer, Admin Panel & Broadcast System.
 */

const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwSr-j8h-BR8mgzU2c-9K0yuLokz7qcTAV8uxsW3ih8XLOADPCamdIg6OxIt7sNsZqQ/exec";
const APP_VERSION = "v7.2.0";

const PODCAST_FOLDER_URL = "https://drive.google.com/drive/folders/11TD5isH5G88Pjo30lJ5Yb3cEPeWZ3FK7?usp=sharing";
const PODCAST_FOLDER_ID = "11TD5isH5G88Pjo30lJ5Yb3cEPeWZ3FK7";

const LANGUAGES = ["All", "Hindi", "Marathi", "Punjabi", "English", "South", "Bengali"];
const CATEGORIES = [
  "All",
  "Bollywood / Hits",
  "90s Retro",
  "Romantic",
  "Party / DJ",
  "Hip-Hop / Pop",
  "8D / Chill / Bhakti"
];

const TAG_LANG_MAP = {
  HI: "Hindi", MR: "Marathi", PB: "Punjabi", EN: "English", SO: "South", BN: "Bengali"
};

const TAG_CAT_MAP = {
  BW: "Bollywood / Hits",
  "90": "90s Retro",
  RM: "Romantic",
  DJ: "Party / DJ",
  HP: "Hip-Hop / Pop",
  "8D": "8D / Chill / Bhakti",
  BH: "8D / Chill / Bhakti"
};

const DEFAULT_RADIOS = [
  { id: "rad_1", name: "Radio City Hindi", lang: "Hindi", genre: "Bollywood • 96 Kbps", thumb: "./radio-thumbs/rad_1.webp", streamUrl: "https://stream.zeno.fm/9phrkb1e3v8uv", info: "Rag Rag Mein Daude City • Mumbai • Non-stop Bollywood & RJ shows.", active: true },
  { id: "rad_2", name: "Radio Mirchi 98.3 FM", lang: "Hindi", genre: "98.3 FM • Bollywood Hits", thumb: "./radio-thumbs/rad_2.webp", streamUrl: "https://stream.zeno.fm/wgaznsmt92quv", info: "Mirchi It's Hot! • Mumbai • Mirchi Top 20 & Bollywood chartbusters.", active: true },
  { id: "rad_3", name: "Ishq FM", lang: "Hindi", genre: "104.8 FM • Romantic Bollywood", thumb: "./radio-thumbs/rad_3.webp", streamUrl: "https://drive.uber.radio/uber/bollywoodlove/icecast.audio", info: "Mumbai • Pure Bollywood romantic & love songs 24/7.", active: true },
  { id: "rad_4", name: "AIR FM Rainbow Delhi", lang: "Hindi", genre: "107.1 FM • Pop & Classics", thumb: "./radio-thumbs/rad_4.webp", streamUrl: "https://radioindia.net/in/fmrainbowdelhi/icecast.audio", info: "Musically Yours • New Delhi • Akashvani Hindi, English & regional hits.", active: true },
  { id: "rad_5", name: "AIR FM Gold Delhi", lang: "Hindi", genre: "100.1 FM • Retro & News", thumb: "./radio-thumbs/rad_5.webp", streamUrl: "https://new.radiosolo.ru/in/fmgolddelhi/icecast.audio", info: "Khara Sona • New Delhi • Old Bollywood classics & hourly news.", active: true },
  { id: "rad_6", name: "90s Bollywood Retro", lang: "Hindi", genre: "Web Radio • 90s Evergreen", thumb: "./radio-thumbs/rad_6.jpg", streamUrl: "https://stream.zeno.fm/f3wvbbqmdg8uv", info: "Golden Era 90s • Handpicked melodic Bollywood tracks from the 1990s.", active: true },
  { id: "rad_7", name: "Red FM 93.5", lang: "Hindi", genre: "93.5 FM • 64 Kbps", thumb: "./radio-thumbs/rad_7.webp", streamUrl: "https://stream.zeno.fm/0r0xa792kwzuv", info: "Bajaate Raho! • New Delhi • Superhits Bollywood, rock & dance.", active: true },
  { id: "rad_8", name: "Bangla Live FM", lang: "Bengali", genre: "Web Radio • Bengali Hits", thumb: "./radio-thumbs/rad_8.jpg", streamUrl: "https://stream.zeno.fm/dbstwo3dvhhtv", info: "Kolkata & Global • Non-stop Bengali modern hits & evergreen melodies.", active: true },
  { id: "rad_9", name: "Radio City Tamil", lang: "South", genre: "Web Radio • Tamil 64 Kbps", thumb: "./radio-thumbs/rad_9.webp", streamUrl: "https://radios.crabdance.com:8002/5", info: "Planet Radio City • Chennai • Kollywood chartbusters & Tamil hits.", active: true },
  { id: "rad_10", name: "Suryan FM 93.5", lang: "South", genre: "93.5 FM • Tamil & Folk", thumb: "./radio-thumbs/rad_10.webp", streamUrl: "https://radios.crabdance.com:8002/2", info: "Sun Group's top Tamil & pop hits from Chennai.", active: true },
  { id: "rad_11", name: "94.3 Club FM", lang: "South", genre: "94.3 FM • Malayalam", thumb: "./radio-thumbs/rad_11.webp", streamUrl: "https://strw3.openstream.co/1452", info: "Kerala's No.1 FM • Award-winning Malayalam pop & club hits.", active: true },
  { id: "rad_12", name: "Mohammed Rafi Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", thumb: "./radio-thumbs/rad_12.webp", streamUrl: "https://stream.zeno.fm/2xx62x8ztm0uv", info: "Golden Voice Tribute • 24/7 timeless classics of Mohammed Rafi.", active: true },
  { id: "rad_13", name: "Kishore Kumar Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", thumb: "./radio-thumbs/rad_13.webp", streamUrl: "https://stream.zeno.fm/0ghtfp8ztm0uv", info: "Evergreen Maestro • Non-stop romantic & soulful hits of Kishore Da.", active: true },
  { id: "rad_14", name: "Radio Lata Mangeshkar", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_14.png", streamUrl: "https://stream.zeno.fm/87xam8pf7tzuv", info: "Nightingale of India • Hindi & Marathi classics of Lata Didi.", active: true },
  { id: "rad_15", name: "Hits Of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_15.webp", streamUrl: "https://stream.zeno.fm/a2gyqzwpwfeuv", info: "India • 24/7 curated mix of popular Hindi cinema songs.", active: true },
  { id: "rad_16", name: "New Hits of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_16.jpg", streamUrl: "https://stream.zeno.fm/rqqps6cbe3quv", info: "Fresh Bollywood releases & latest chart-toppers.", active: true },
  { id: "rad_17", name: "Radio Hungama Evergreen Bollywood", lang: "Hindi", genre: "Web Radio • 96 Kbps", thumb: "./radio-thumbs/rad_17.webp", streamUrl: "https://server.mixify.in:8010/radio.mp3", info: "Hungama Mumbai • Soulful evergreen Hindi hits.", active: true },
  { id: "rad_18", name: "Non Stop Hindi Radio", lang: "Hindi", genre: "Web Radio • 64 Kbps", thumb: "./radio-thumbs/rad_18.png", streamUrl: "https://s5.voscast.com:8217/stream", info: "India • Back-to-back Bollywood hits.", active: true },
  { id: "rad_19", name: "Radio Hungama 90s Once Again", lang: "Hindi", genre: "Web Radio • 96 Kbps", thumb: "./radio-thumbs/rad_19.webp", streamUrl: "https://stream.zeno.fm/rm4i9pdex3cuv", info: "Hungama Mumbai • Relive 90s Bollywood romance & beats.", active: true },
  { id: "rad_20", name: "Radio Retro Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_20.webp", streamUrl: "https://stream.zeno.fm/g372rxef798uv", info: "Heart-touching 80s, 90s & 2000s Bollywood hits.", active: true },
  { id: "rad_21", name: "Bollywood Radio and Beyond", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_21.webp", streamUrl: "https://s6.yesstreaming.net/proxy/john1237?mp=/live", info: "Classic Indian Hindi hits blended with English favorites.", active: true },
  { id: "rad_22", name: "Hindi Desi Bollywood Evergreen Hits", lang: "Hindi", genre: "Web Radio • Desi Classics", thumb: "./radio-thumbs/rad_22.webp", streamUrl: "https://cast2.asurahosting.com/proxy/hindides/stream", info: "Channel 1 • Non-stop desi Bollywood oldies.", active: true },
  { id: "rad_23", name: "Hindi Desi Bollywood Evergreen Hits - Ch 2", lang: "Hindi", genre: "Web Radio • Desi Classics", thumb: "./radio-thumbs/rad_23.jpg", streamUrl: "https://eu1.reliastream.com/proxy/hindi?mp=/stream", info: "Channel 2 • Alternate stream of timeless Hindi cinema.", active: true },
  { id: "rad_24", name: "Telugu NRI Radio", lang: "South", genre: "Web Radio • Tollywood", thumb: "./radio-thumbs/rad_24.jpg", streamUrl: "https://cast5.asurahosting.com:2199/proxy/telugunr?mp=/stream", info: "Global Telugu • Tollywood superhits & melodies.", active: true },
  { id: "rad_25", name: "Kiss FM", lang: "English", genre: "Web Radio • English & Pop", thumb: "./radio-thumbs/rad_25.jpg", streamUrl: "https://srv02.onlineradio.voaplus.com/kissfm", info: "International Pop • Top English chart hits & dance.", active: true },
  { id: "rad_26", name: "Gold FM Live", lang: "English", genre: "93.0 FM • 96 Kbps", thumb: "./radio-thumbs/rad_26.png", streamUrl: "https://radio.lotustechnologieslk.net:2020/stream/goldfmgarden", info: "Colombo • Classic English retro & disco hits.", active: true },
  { id: "rad_27", name: "Radio Namkin", lang: "Hindi", genre: "Web Radio • 128 Kbps", thumb: "./radio-thumbs/rad_27.jpg", streamUrl: "https://stream-19.zeno.fm/84h7fsbaqv5tv", info: "Mumbai • Crisp collection of classic Bollywood melodies.", active: true },
  { id: "rad_28", name: "Radio Olive Retro", lang: "Hindi", genre: "106.3 FM • Bollywood Retro", thumb: "./radio-thumbs/rad_28.jpg", streamUrl: "https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_OLIVE_RETRO_S03AAC.aac", info: "Doha, Qatar • 24/7 evergreen retro Hindi tracks.", active: true },
  { id: "rad_29", name: "Hindvani", lang: "Hindi", genre: "91.5 FM • Hindi & Community", thumb: "./radio-thumbs/rad_29.jpg", streamUrl: "https://edge.iono.fm/xice/129_medium.aac", info: "South Africa • Bollywood music & Indian community radio.", active: true },
  { id: "rad_30", name: "Radio Beat Retro", lang: "South", genre: "Web Radio • Tamil Retro", thumb: "./radio-thumbs/rad_30.jpg", streamUrl: "https://listen.openstream.co/4732/audio", info: "Tamil Classics • Golden era Tamil cinema melodies.", active: true },
  { id: "rad_31", name: "Mirchi SA", lang: "Hindi", genre: "Web Radio • Bollywood & Pop", thumb: "./radio-thumbs/rad_31.jpg", streamUrl: "https://vm65162.streamerr.co/listen/mirchi/radio.mp3", info: "South Africa • Trending Bollywood hits & global beats.", active: true },
  { id: "rad_32", name: "Megazone South", lang: "South", genre: "Web Radio • Bollywood & Tamil", thumb: "./radio-thumbs/rad_32.jpg", streamUrl: "https://vm65162.streamerr.co/listen/megazone_south/radio.mp3", info: "High-energy Indian music, Tamil & Bollywood pop.", active: true },
  { id: "rad_33", name: "CINA Radio 1650 AM", lang: "Punjabi", genre: "88.9 FM / 1650 AM • Punjabi & Hindi", thumb: "./radio-thumbs/rad_33.jpg", streamUrl: "https://ice8.securenetsystems.net/CINA", info: "Mississauga, Canada • Punjabi, Hindi & Bengali hits.", active: true },
  { id: "rad_34", name: "Janvani 90.8 FM", lang: "South", genre: "90.8 FM • Malayalam Community", thumb: "./radio-thumbs/rad_34.png", streamUrl: "https://radiosavre.com:8060/radio.mp3", info: "Kerala • Malayalam community programs & Indian music.", active: true },
  { id: "rad_35", name: "Humm FM", lang: "Hindi", genre: "104.2 FM / 702 AM • Bollywood", thumb: "./radio-thumbs/rad_35.jpg", streamUrl: "https://digitalstreams.mediaworks.nz/humm_net_icy", info: "Auckland, NZ • Non-stop Bollywood hits.", active: true },
  { id: "rad_36", name: "Ente Radio", lang: "South", genre: "91.2 FM • Malayalam Community", thumb: "./radio-thumbs/rad_36.jpg", streamUrl: "https://cast1.my-control-panel.com/proxy/enteradio/stream", info: "Kerala • Local Malayalam music & community broadcasts.", active: true }
];

const DB_NAME = "admusic_offline_db";
const DB_STORE = "audio_blobs";
const MAX_OFFLINE_SONGS = 45;
let autoCacheRunToken = 0;
let recentAutoDjHistory = [];

const podcastState = {
  items: [],
  currentIndex: -1,
  folderUrl: PODCAST_FOLDER_URL,
  loaded: false
};

function getDeviceId() {
  let devId = localStorage.getItem("admusic_device_id");
  if (!devId) {
    devId = "DEV-" + Math.random().toString(36).slice(2, 10).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    localStorage.setItem("admusic_device_id", devId);
  }
  return devId;
}

const state = {
  user: JSON.parse(localStorage.getItem("admusic_user") || "null"),
  deviceId: getDeviceId(),
  allSongs: [],
  songs: [],
  radios: [...DEFAULT_RADIOS],
  broadcast: JSON.parse(localStorage.getItem("admusic_last_broadcast") || "null"),
  currentIndex: -1,
  lastSongIndex: 0,
  isRadioMode: false,
  activeMode: "music", // "music" | "radio" | "podcast" | "ebook"
  radioIndex: -1,
  radioSkipCount: 0,
  hiddenRadios: new Set(JSON.parse(localStorage.getItem("admusic_hidden_radios") || "[]")),
  favoriteRadios: new Set(JSON.parse(localStorage.getItem("admusic_fav_radios") || "[]")),
  selectedLang: localStorage.getItem("admusic_lang") || "All",
  selectedCategory: localStorage.getItem("admusic_cat") || "All",
  serverReady: false,
  playToken: 0,
  isPlaying: false,
  shuffle: false,
  loop: false,
  autoDjEnabled: localStorage.getItem("ad_music_autodj") === "1",
  favorites: new Set(JSON.parse(localStorage.getItem("admusic_favs") || "[]")),
  offlineIds: new Set(JSON.parse(localStorage.getItem("admusic_offline_ids") || "[]")),
  manualOfflineIds: new Set(JSON.parse(localStorage.getItem("admusic_manual_offline") || "[]")),
  subTab: "all",
  selectedAlbum: null,
  blobCache: new Map(),
  silenceCounter: 0,
  eqGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  acousticGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  bassDb: 0,
  trebleDb: 0,
  activeAcousticMode: "pure",
  smartBeatBass: false,
  crossfadeSec: 3
};

const audio = new Audio();
audio.crossOrigin = "anonymous";
audio.preload = "none";
const radioAudio = new Audio();
radioAudio.preload = "none";

let audioCtx, sourceNode, gainNode, compressorNode, analyserNode;
const eqFilters = [];
const EQ_FREQS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ_LABELS = ["31", "62", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];
const EQ_PRESETS = {
  normal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  dance: [7, 5, 3, 0, -2, 1, 4, 6, 7, 7],
  folk: [4, 3, 1, 2, 4, 3, 1, 3, 4, 3],
  hiphop: [8, 6, 4, 2, -2, -1, 2, 4, 5, 5],
  pop: [-2, 1, 4, 5, 4, 1, -1, 3, 5, 6]
};

const ACOUSTIC_PRESETS = {
  pure: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  solid: [6, 5, 3, 1, 0, 0, 1, 2, 2, 1],
  around: [4, 3, 0, -3, -2, 1, 4, 5, 6, 5],
  strong: [7, 6, 4, 2, 0, 2, 4, 5, 6, 5],
  steady: [3, 2, 1, 1, 0, 0, 1, 2, 2, 3],
  resonant: [5, 4, 2, 0, -3, 3, 5, 4, 3, 4],
  amiable: [2, 3, 3, 2, 1, 1, 2, 3, 2, 1],
  tall: [-2, 0, 2, 3, 4, 4, 5, 6, 7, 7],
  color: [4, 3, 0, 3, 4, 2, 3, 5, 4, 5],
  crisp: [-3, -1, 0, 2, 3, 4, 6, 8, 8, 7],
  bright: [-2, 0, 1, 2, 3, 4, 5, 7, 8, 8],
  express: [5, 4, 2, 3, 4, 3, 4, 5, 5, 4]
};

/* ==================== VOLUME HELPER (SYNCED WITH #volumeSlider 0-200) ==================== */
function getMainVolumeSlider() {
  return document.getElementById("volumeSlider") || document.getElementById("volSlider");
}

function getMainVolumeRatio() {
  const el = getMainVolumeSlider();
  const raw = el ? Number(el.value) : 100;
  return Math.max(0, Math.min(2, raw / 100));
}

function applyVolumeEverywhere(rawValue) {
  const val = Math.max(0, Math.min(200, Number(rawValue)));
  const mainSlider = getMainVolumeSlider();
  if (mainSlider && String(mainSlider.value) !== String(val)) mainSlider.value = String(val);

  const volVal = document.getElementById("volVal");
  if (volVal) volVal.textContent = `${val}%`;

  const cloneVol = document.getElementById("eqCloneVolSlider");
  const cloneVolLbl = document.getElementById("eqCloneVolVal");
  const cloneBoost = document.getElementById("eqCloneBoostSlider");
  const cloneBoostLbl = document.getElementById("eqCloneBoostVal");

  if (cloneVol) cloneVol.value = String(Math.min(100, val));
  if (cloneVolLbl) cloneVolLbl.textContent = `${Math.min(100, val)}%`;
  if (cloneBoost && val >= 100) cloneBoost.value = String(val);
  if (cloneBoostLbl && val >= 100) cloneBoostLbl.textContent = `${val}%`;

  const ratio = val / 100;
  radioAudio.volume = Math.max(0, Math.min(1, ratio));
  if (gainNode && audioCtx) {
    gainNode.gain.setTargetAtTime(ratio, audioCtx.currentTime, 0.02);
  } else {
    audio.volume = Math.max(0, Math.min(1, ratio));
  }
}

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", async () => {
  injectGlobalFixesCSS();
  await syncOfflineIdsFromDB();
  initEQUI();
  injectSettingsInfoAndMsgCard();
  syncPlayerModeControls(false);
  bindEvents();
  injectServerReadyBar();
  setServerStatus("WAITING");
  initCircularVisualizer();
  ensureVersionDisplay();
  renderRadioList();

  const savedAccent = localStorage.getItem("admusic_accent");
  if (savedAccent) setAccentColor(savedAccent);

  applyVolumeEverywhere(100);
  syncAutoDjBtnUI();

  if (!state.user) {
    document.getElementById("authScreen")?.classList.remove("hidden");
  } else {
    renderProfile();
    loadSongs();
  }
});

function injectGlobalFixesCSS() {
  if (document.getElementById("adGlobalFixesCSS")) return;
  const style = document.createElement("style");
  style.id = "adGlobalFixesCSS";
  style.textContent = `
    #toast { top: 64px !important; bottom: auto !important; pointer-events: none !important; z-index: 9999 !important; }
    .album-item { transition: transform 0.18s ease, box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease; }
    .album-item:active { transform: scale(0.98); }
    .album-item.album-glowing {
      background: linear-gradient(135deg, rgba(0,245,212,0.16), rgba(168,85,247,0.16)) !important;
      border: 1.5px solid #00f5d4 !important;
      box-shadow: 0 0 18px rgba(0,245,212,0.35), inset 0 0 12px rgba(168,85,247,0.2) !important;
    }
    .play-alb-btn.btn-clicked {
      transform: scale(1.22); background: #00f5d4 !important; color: #041019 !important; box-shadow: 0 0 14px #00f5d4;
    }
    .ad-status-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 7px; vertical-align: middle; }
    .ad-dot-live { background: #22c55e; box-shadow: 0 0 8px #22c55e; animation: adPulseGreen 1.4s infinite ease-out; }
    .ad-dot-connecting { background: #facc15; box-shadow: 0 0 8px #facc15; animation: adBlinkYellow 0.75s infinite alternate ease-in-out; }
    .ad-dot-offline { background: #ef4444; box-shadow: 0 0 8px #ef4444; animation: adPulseRed 1s infinite ease-in-out; }
    @keyframes adPulseGreen { 0%{transform:scale(1);} 70%{box-shadow:0 0 0 8px rgba(34,197,94,0);transform:scale(1.12);} 100%{transform:scale(1);} }
    @keyframes adBlinkYellow { 0%{opacity:0.35;transform:scale(0.85);} 100%{opacity:1;transform:scale(1.15);} }
    @keyframes adPulseRed { 0%,100%{opacity:1;} 50%{opacity:0.45;} }
    .ad-chip {
      padding: 5px 12px; border-radius: 999px; font-size: 11.5px; font-weight: 600; white-space: nowrap;
      cursor: pointer; background: rgba(255,255,255,0.06); color: #cbd5e1; border: 1px solid rgba(255,255,255,0.12);
    }
    .ad-chip.active { background: linear-gradient(135deg,#00f5d4,#0284c7); color: #041019; border-color: #00f5d4; }
    .auto-dj-btn.active {
      background: linear-gradient(135deg,#06b6d4,#9333ea) !important; color: #fff !important;
      border-color: #00f5d4 !important; box-shadow: 0 0 14px rgba(0,245,212,0.5) !important;
    }
  `;
  document.head.appendChild(style);
}

function syncAutoDjBtnUI() {
  const btn = document.getElementById("autoDjBtn");
  if (!btn) return;
  btn.classList.toggle("active", state.autoDjEnabled);
  btn.textContent = state.autoDjEnabled ? "Auto DJ: ON" : "Auto DJ";
}

/* ==================== RADIO VS MUSIC CONTROLS ==================== */
function syncPlayerModeControls(isRadio) {
  ["loopBtn", "shuffleBtn", "offlineBtn", "rew10Btn", "fwd10Btn", "ringtoneCutBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isRadio ? "none" : "";
  });

  const mainVol = getMainVolumeSlider();
  if (mainVol) {
    mainVol.max = isRadio ? "100" : "200";
    if (isRadio && Number(mainVol.value) > 100) applyVolumeEverywhere(100);
  }

  const eqBoostWrap = document.getElementById("eqCloneBoostWrap");
  if (eqBoostWrap) eqBoostWrap.style.display = isRadio ? "none" : "block";

  const favBtn = document.getElementById("favBtn");
  if (favBtn) {
    if (isRadio) {
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      const radKey = rad ? (rad.id || rad.name) : "";
      favBtn.classList.toggle("active-state", Boolean(radKey && state.favoriteRadios.has(radKey)));
    } else {
      const song = state.songs[state.currentIndex];
      favBtn.classList.toggle("active-state", Boolean(song && state.favorites.has(song.id)));
    }
  }
}

/* ==================== INDEXEDDB SLIDING-WINDOW OFFLINE CACHE ==================== */
function openOfflineDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBlobToOfflineDB(keyId, blob) {
  if (!keyId || !blob) return;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readwrite");
      const store = tx.objectStore(DB_STORE);
      const keysReq = store.getAllKeys();
      keysReq.onsuccess = () => {
        const keys = keysReq.result || [];
        if (keys.length >= MAX_OFFLINE_SONGS && !keys.includes(keyId)) {
          const evictKey = keys.find(k => !state.manualOfflineIds.has(k)) || keys[0];
          if (evictKey && evictKey !== keyId) {
            store.delete(evictKey);
            state.offlineIds.delete(evictKey);
            if (state.blobCache.has(evictKey)) {
              URL.revokeObjectURL(state.blobCache.get(evictKey));
              state.blobCache.delete(evictKey);
            }
          }
        }
        store.put(blob, keyId);
      };
      tx.oncomplete = () => {
        state.offlineIds.add(keyId);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        updateOfflineCount();
        resolve(true);
      };
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function getBlobFromOfflineDB(keyId) {
  if (!keyId) return null;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(keyId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function deleteFromOfflineDB(keyId, force = false) {
  if (!keyId) return;
  if (!force && state.manualOfflineIds.has(keyId)) return;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(keyId);
      tx.oncomplete = () => {
        state.offlineIds.delete(keyId);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        if (state.blobCache.has(keyId)) {
          URL.revokeObjectURL(state.blobCache.get(keyId));
          state.blobCache.delete(keyId);
        }
        updateOfflineCount();
        if (state.serverReady) setServerStatus("READY");
        resolve(true);
      };
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function syncOfflineIdsFromDB() {
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAllKeys();
      req.onsuccess = () => {
        state.offlineIds = new Set(req.result || []);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        updateOfflineCount();
        resolve();
      };
      req.onerror = () => resolve();
    });
  } catch (_) {}
}

function saveManualOfflinePrefs() {
  try {
    localStorage.setItem("admusic_manual_offline", JSON.stringify([...state.manualOfflineIds]));
  } catch (_) {}
}

/* ==================== SETTINGS: BELL + RED DOT & INFO MODAL ==================== */
function injectSettingsInfoAndMsgCard() {
  const settingsTabBtn = document.querySelector('.nav-tab[data-tab="settingsTab"]');
  if (settingsTabBtn && !document.getElementById("settingsTabRedDot")) {
    settingsTabBtn.style.position = "relative";
    const tabDot = document.createElement("span");
    tabDot.id = "settingsTabRedDot";
    tabDot.style.cssText = "display:none;position:absolute;top:4px;right:6px;width:8px;height:8px;border-radius:50%;background:#ef4444;box-shadow:0 0 6px #ef4444;";
    settingsTabBtn.appendChild(tabDot);
  }

  const settingsTab = document.getElementById("settingsTab");
  if (!settingsTab || document.getElementById("settingsInfoAndMsgCard")) return;

  const card = document.createElement("div");
  card.id = "settingsInfoAndMsgCard";
  card.className = "card";
  card.innerHTML = `
    <h3>Notifications & App Info</h3>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
      <div>
        <strong style="font-size:13px;">Announcements & Messages</strong>
        <div class="muted" style="font-size:11px;">Admin updates aur zaroori notifications dekhein</div>
      </div>
      <button id="settingsMsgBtn" type="button" class="btn-chip" style="position:relative;padding:8px 14px;font-weight:700;">
        Messages
        <span id="broadcastRedDot" style="display:none;position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:#ef4444;box-shadow:0 0 8px #ef4444;border:1.5px solid #0b1315;"></span>
      </button>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;">
      <div>
        <strong style="font-size:13px;">AD Music • Maruthi Technologies</strong>
        <div class="muted" style="font-size:11px;">About, Founder, Copyright & Privacy Policy</div>
      </div>
      <button id="settingsInfoBtn" type="button" class="btn-chip" style="padding:8px 14px;font-weight:700;">Info</button>
    </div>
  `;

  const adminSec = document.getElementById("adminSection");
  if (adminSec) settingsTab.insertBefore(card, adminSec);
  else settingsTab.appendChild(card);

  document.getElementById("settingsMsgBtn").onclick = showBroadcastModal;
  document.getElementById("settingsInfoBtn").onclick = showAppInfoModal;
  updateBroadcastRedDot();
}

function updateBroadcastRedDot() {
  const dot = document.getElementById("broadcastRedDot");
  const tabDot = document.getElementById("settingsTabRedDot");
  const b = state.broadcast;
  const hasUnread = Boolean(b && b.id && b.message && localStorage.getItem("admusic_read_broadcast_id") !== b.id);
  if (dot) dot.style.display = hasUnread ? "block" : "none";
  if (tabDot) tabDot.style.display = hasUnread ? "block" : "none";
}

function showBroadcastModal() {
  document.getElementById("broadcastModal")?.remove();
  const b = state.broadcast;
  if (b && b.id) {
    localStorage.setItem("admusic_read_broadcast_id", b.id);
    updateBroadcastRedDot();
  }
  const timeLabel = b && b.updatedAt ? new Date(b.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "";
  const modal = document.createElement("div");
  modal.id = "broadcastModal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(4,9,20,0.88);backdrop-filter:blur(10px);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;";
  modal.innerHTML = `
    <div style="background:#0c1526;border:1px solid rgba(20,184,166,0.35);border-radius:18px;max-width:410px;width:100%;padding:20px;color:#f8fafc;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;font-size:17px;color:#14b8a6;">Announcements & Messages</h3>
        <button id="closeBcastTop" type="button" style="background:rgba(255,255,255,0.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
      </div>
      ${b && b.message ? `
        <div style="background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.25);border-radius:12px;padding:14px;margin-bottom:16px;">
          <div style="font-size:11px;color:#14b8a6;font-weight:600;margin-bottom:6px;">From AD Music Admin ${timeLabel ? "• " + timeLabel : ""}</div>
          <div style="font-size:13.5px;color:#f1f5f9;line-height:1.6;white-space:pre-wrap;">${b.message}</div>
        </div>
      ` : `<div style="text-align:center;padding:24px 12px;color:#94a3b8;font-size:13px;">Abhi koi naya message nahi hai.</div>`}
      <button id="closeBcastBtn" type="button" class="btn-primary full-w">Got It</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById("closeBcastTop").onclick = () => modal.remove();
  document.getElementById("closeBcastBtn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

function showAppInfoModal() {
  document.getElementById("appInfoModal")?.remove();
  const modal = document.createElement("div");
  modal.id = "appInfoModal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(4,9,20,0.9);backdrop-filter:blur(10px);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;";
  modal.innerHTML = `
    <div style="background:#0c1526;border:1px solid rgba(20,184,166,0.35);border-radius:18px;max-width:440px;width:100%;max-height:86vh;overflow-y:auto;padding:22px;color:#f8fafc;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="logo.png" onerror="this.style.display='none'" style="width:38px;height:38px;border-radius:10px;">
          <div>
            <h3 style="margin:0;font-size:18px;color:#14b8a6;">AD Music</h3>
            <div style="font-size:11px;color:#94a3b8;">Version ${APP_VERSION} • Cloud & Offline Audio Player</div>
          </div>
        </div>
        <button id="closeAppInfoTop" type="button" style="background:rgba(255,255,255,0.08);border:none;color:#cbd5e1;width:30px;height:30px;border-radius:50%;cursor:pointer;">✕</button>
      </div>
      <div style="background:rgba(255,255,255,0.04);border-radius:12px;padding:12px;margin-bottom:14px;font-size:13px;line-height:1.75;">
        <div><span style="color:#94a3b8;">Company:</span> <strong>Maruthi Technologies</strong></div>
        <div><span style="color:#94a3b8;">Founder & Developer:</span> <strong style="color:#14b8a6;">Amar Singh Tomar</strong></div>
        <div><span style="color:#94a3b8;">Copyright:</span> © 2026 AD Music • Maruthi Technologies. All Rights Reserved.</div>
      </div>
      <div style="background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.25);border-radius:12px;padding:12px;margin-bottom:16px;font-size:11.5px;color:#cbd5e1;line-height:1.6;">
        <h4 style="margin:0 0 6px;font-size:13px;color:#e9d5ff;">Privacy Policy & Terms</h4>
        <p style="margin:0 0 6px;">1. Account security ke liye sirf Name, Email aur Device ID use hota hai.</p>
        <p style="margin:0 0 6px;">2. Offline tracks sirf aapke device ke local storage mein rehte hain.</p>
        <p style="margin:0;">3. Access code sharing mana hai.</p>
      </div>
      <button id="closeAppInfoBtn" type="button" class="btn-primary full-w">Close</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById("closeAppInfoTop").onclick = () => modal.remove();
  document.getElementById("closeAppInfoBtn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

function injectAdminBroadcastBox() {
  const adminSec = document.getElementById("adminSection");
  if (!adminSec || document.getElementById("adminBroadcastBox")) return;
  const box = document.createElement("div");
  box.id = "adminBroadcastBox";
  box.style.cssText = "margin:10px 0;padding:12px;border-radius:12px;background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.28);";
  box.innerHTML = `
    <div style="font-size:12px;font-weight:700;color:#14b8a6;margin-bottom:6px;">Broadcast Message to All Users</div>
    <textarea id="adminBroadcastInput" rows="2" placeholder="Sabhi users ke liye message..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);background:#060d1a;color:#f8fafc;font-size:12px;margin-bottom:8px;">${state.broadcast?.message || ""}</textarea>
    <button id="sendBroadcastBtn" type="button" class="btn-primary full-w">Send Broadcast</button>
  `;
  const head = adminSec.querySelector(".admin-head");
  if (head && head.nextSibling) adminSec.insertBefore(box, head.nextSibling);
  else adminSec.prepend(box);

  document.getElementById("sendBroadcastBtn").onclick = async () => {
    const btn = document.getElementById("sendBroadcastBtn");
    const msg = (document.getElementById("adminBroadcastInput").value || "").trim();
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      const res = await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "sendBroadcast", email: state.user.email, message: msg })
      });
      const data = await res.json();
      showToast(data.message || "Broadcast updated!");
      await loadSongs();
    } catch (_) {
      showToast("Broadcast send failed");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send Broadcast";
    }
  };
}

/* ==================== SERVER READY BAR & FILTERS ==================== */
function injectServerReadyBar() {
  if (document.getElementById("serverStatusBar")) return;
  const playerTab = document.getElementById("playerTab");
  if (!playerTab) return;
  const bar = document.createElement("div");
  bar.id = "serverStatusBar";
  bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin:4px auto 6px;padding:6px 12px;border-radius:999px;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.1);font-size:11.5px;max-width:340px;";
  bar.innerHTML = `
    <span id="serverReadyText"><span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">WAITING</strong> • Connecting...</span>
    <button id="openFilterModalBtn" type="button" style="background:rgba(0,245,212,0.14);color:#00f5d4;border:1px solid rgba(0,245,212,0.35);border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:600;cursor:pointer;">${state.selectedLang} • ${state.selectedCategory}</button>
  `;
  playerTab.insertAdjacentElement("afterbegin", bar);
  document.getElementById("openFilterModalBtn").onclick = showPreferenceModal;
}

function setServerStatus(mode) {
  const el = document.getElementById("serverReadyText");
  if (!el) return;
  if (mode === "READY") {
    state.serverReady = true;
    const offlineInCat = state.songs.filter(s => state.offlineIds.has(s.id)).length;
    el.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">PLAYER READY</strong> • ${state.songs.length} (⬇${offlineInCat})`;
  } else {
    state.serverReady = false;
    el.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">WAITING</strong> • Syncing Server...`;
  }
}

function updateFilterButtonBadge() {
  const btn = document.getElementById("openFilterModalBtn");
  if (btn) btn.textContent = `${state.selectedLang} • ${state.selectedCategory}`;
}

function parseFolderTag(text) {
  const m = String(text || "").match(/\[([A-Za-z]{2})-([A-Za-z0-9]{2})\]/);
  if (!m) return null;
  return { lang: TAG_LANG_MAP[m[1].toUpperCase()] || null, cat: TAG_CAT_MAP[m[2].toUpperCase()] || null };
}

function detectLanguage(text) {
  const parsed = parseFolderTag(text);
  if (parsed?.lang) return parsed.lang;
  const t = String(text || "").toLowerCase();
  if (t.includes("marathi") || t.includes("lavani")) return "Marathi";
  if (t.includes("punjabi") || t.includes("bhangra")) return "Punjabi";
  if (t.includes("tamil") || t.includes("telugu") || t.includes("malayalam") || t.includes("kannada")) return "South";
  if (t.includes("bangla") || t.includes("bengali")) return "Bengali";
  if (t.includes("english") || t.includes("pop")) return "English";
  return "Hindi";
}

function detectCategory(text) {
  const parsed = parseFolderTag(text);
  if (parsed?.cat) return parsed.cat;
  const t = String(text || "").toLowerCase();
  if (t.includes("90s") || t.includes("retro") || t.includes("old") || t.includes("classic")) return "90s Retro";
  if (t.includes("romantic") || t.includes("love") || t.includes("ishq")) return "Romantic";
  if (t.includes("party") || t.includes("dj") || t.includes("remix") || t.includes("dance")) return "Party / DJ";
  if (t.includes("hip-hop") || t.includes("hiphop") || t.includes("rap")) return "Hip-Hop / Pop";
  if (t.includes("8d") || t.includes("chill") || t.includes("lofi") || t.includes("bhakti")) return "8D / Chill / Bhakti";
  return "Bollywood / Hits";
}

function applyLanguageAndCategoryFilter(shouldPrompt = false) {
  const lang = state.selectedLang;
  const cat = state.selectedCategory;
  let filtered = state.allSongs.filter(s => {
    const meta = `${s.title} ${s.artist} ${s.album} ${s.category || ""}`;
    const sLang = s.language || detectLanguage(meta);
    const sCat = s.category || detectCategory(meta);
    const albName = cleanAlbumName(s.album);
    const langOk = lang === "All" || sLang.toLowerCase() === lang.toLowerCase();
    const catOk = cat === "All" || sCat.toLowerCase() === cat.toLowerCase() || albName.toLowerCase() === cat.toLowerCase();
    return langOk && catOk;
  });
  if (filtered.length === 0 && state.allSongs.length > 0) filtered = [...state.allSongs];

  const downloadedFirst = filtered.filter(s => state.offlineIds.has(s.id));
  const onlineRest = filtered.filter(s => !state.offlineIds.has(s.id));
  state.songs = [...downloadedFirst, ...onlineRest];

  if (!state.isPlaying) {
    state.currentIndex = -1;
    state.lastSongIndex = 0;
  }

  updateFilterButtonBadge();
  renderQuickFilterChips();
  renderLibrary();
  renderRadioList();

  if (state.serverReady) {
    setServerStatus("READY");
    autoCacheCategoryAlbums(3);
  }
  if (shouldPrompt) showPreferenceModal();
}

function showPreferenceModal() {
  document.getElementById("adPrefModal")?.remove();
  const albumCats = new Set(CATEGORIES);
  state.allSongs.forEach(s => {
    const alb = cleanAlbumName(s.album);
    if (alb && alb !== "Singles") albumCats.add(alb);
  });

  const modal = document.createElement("div");
  modal.id = "adPrefModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,0.86);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:16px;";
  modal.innerHTML = `
    <div style="width:100%;max-width:380px;background:linear-gradient(160deg,#0f172a,#090d16);border:1px solid rgba(0,245,212,0.35);border-radius:22px;padding:20px;">
      <h3 style="margin:0 0 12px;font-size:16px;color:#f8fafc;">Choose Language & Mood</h3>
      <div style="font-size:11px;color:#38bdf8;font-weight:700;margin-bottom:6px;">1. Language</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px;">
        ${LANGUAGES.map(l => `<button type="button" class="ad-chip modal-lang-chip ${state.selectedLang === l ? "active" : ""}" data-val="${l}">${l}</button>`).join("")}
      </div>
      <div style="font-size:11px;color:#a855f7;font-weight:700;margin-bottom:6px;">2. Category / Folder</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:18px;max-height:120px;overflow-y:auto;">
        ${[...albumCats].slice(0, 12).map(c => `<button type="button" class="ad-chip modal-cat-chip ${state.selectedCategory === c ? "active" : ""}" data-val="${c}">${c}</button>`).join("")}
      </div>
      <button id="applyPrefBtn" type="button" style="width:100%;padding:11px;border:none;border-radius:12px;font-weight:700;font-size:14px;cursor:pointer;background:linear-gradient(135deg,#00f5d4,#0284c7);color:#041019;">
        Load Selected (${state.selectedLang} • ${state.selectedCategory})
      </button>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll(".modal-lang-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".modal-lang-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedLang = btn.dataset.val;
      document.getElementById("applyPrefBtn").textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
    };
  });
  modal.querySelectorAll(".modal-cat-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".modal-cat-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCategory = btn.dataset.val;
      document.getElementById("applyPrefBtn").textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
    };
  });
  document.getElementById("applyPrefBtn").onclick = () => {
    localStorage.setItem("admusic_lang", state.selectedLang);
    localStorage.setItem("admusic_cat", state.selectedCategory);
    localStorage.setItem("admusic_pref_done", "1");
    modal.remove();
    applyLanguageAndCategoryFilter(false);
    restoreLastPlayedTrack();
  };
}

function renderQuickFilterChips() {
  const tracksContainer = document.getElementById("tracksListContainer");
  if (!tracksContainer) return;
  let chipBar = document.getElementById("tracksLangChipBar");
  if (!chipBar) {
    chipBar = document.createElement("div");
    chipBar.id = "tracksLangChipBar";
    tracksContainer.parentElement.insertBefore(chipBar, tracksContainer);
  }
  chipBar.style.cssText = "display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding:6px 4px 10px;margin-bottom:4px;flex-shrink:0;scrollbar-width:none;";
  chipBar.innerHTML = LANGUAGES.map(l => `<button type="button" class="ad-chip ${state.selectedLang === l ? "active" : ""}" data-lang="${l}">${l}</button>`).join("") +
    `<button type="button" class="ad-chip" id="moreCatChipBtn" style="border-color:#a855f7;color:#e9d5ff;">${state.selectedCategory}</button>`;

  chipBar.querySelectorAll("[data-lang]").forEach(btn => {
    btn.onclick = () => {
      state.selectedLang = btn.dataset.lang;
      localStorage.setItem("admusic_lang", state.selectedLang);
      applyLanguageAndCategoryFilter(false);
    };
  });
  const moreBtn = document.getElementById("moreCatChipBtn");
  if (moreBtn) moreBtn.onclick = showPreferenceModal;
}

/* ==================== HARD AUDIO MUTEX ==================== */
function hardStopMusic() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}

function hardStopRadio() {
  clearTimeout(window._radioLoadTimer);
  radioAudio.pause();
  radioAudio.removeAttribute("src");
  radioAudio.load();
}

function savePlaybackState() {
  if (state.isRadioMode || state.activeMode === "podcast" || state.currentIndex < 0 || !state.songs[state.currentIndex]) return;
  try {
    localStorage.setItem("admusic_last_played", JSON.stringify({
      songId: state.songs[state.currentIndex].id,
      time: Math.floor(audio.currentTime || 0)
    }));
  } catch (_) {}
}

async function restoreLastPlayedTrack() {
  if (state.isPlaying || state.isRadioMode || state.activeMode === "podcast" || !state.songs.length) return;
  const raw = localStorage.getItem("admusic_last_played");
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    const idx = state.songs.findIndex(s => s.id === saved.songId);
    if (idx === -1) return;
    const song = state.songs[idx];
    state.currentIndex = idx;
    state.lastSongIndex = idx;
    state.isRadioMode = false;
    syncPlayerModeControls(false);
    document.getElementById("playerTitle").textContent = song.title;
    document.getElementById("playerArtist").textContent = `${song.artist} • ${cleanAlbumName(song.album)}`;
    updateCoverDisplay(song);
    updateUtilityStates(song);
    renderLibrary();
    const src = await resolveAudioSrc(song);
    if (state.isPlaying || state.isRadioMode || state.activeMode === "podcast") return;
    audio.src = src;
    audio.addEventListener("loadedmetadata", () => {
      if (saved.time > 0 && saved.time < audio.duration) {
        audio.currentTime = saved.time;
        const seekSlider = document.getElementById("seekSlider");
        if (seekSlider) seekSlider.value = (saved.time / audio.duration) * 100;
        document.getElementById("currentTime").textContent = formatTime(saved.time);
        document.getElementById("totalTime").textContent = formatTime(audio.duration);
      }
    }, { once: true });
  } catch (_) {}
}

/* ==================== CORE AUDIO, EQ & LIBRARY ==================== */
function ensureVersionDisplay() {
  const el = document.getElementById("appVersionBadge");
  if (el) el.textContent = APP_VERSION;
}

function applyEffectiveEqToAudio() {
  if (!eqFilters.length) return;
  const eqOn = document.getElementById("eqMasterToggle")?.checked ?? true;
  const fxOn = document.getElementById("fxMasterToggle")?.checked ?? true;
  const bassBoost = eqOn ? (state.bassDb || 0) : 0;
  const trebleBoost = eqOn ? (state.trebleDb || 0) : 0;

  eqFilters.forEach((f, i) => {
    const baseGain = eqOn ? (state.eqGains[i] || 0) : 0;
    const acGain = fxOn ? (state.acousticGains[i] || 0) * 0.65 : 0;
    let knobExtra = 0;
    if (i === 0) knobExtra = bassBoost;
    else if (i === 1) knobExtra = bassBoost * 0.7;
    else if (i === 2) knobExtra = bassBoost * 0.3;
    else if (i === eqFilters.length - 3) knobExtra = trebleBoost * 0.3;
    else if (i === eqFilters.length - 2) knobExtra = trebleBoost * 0.7;
    else if (i === eqFilters.length - 1) knobExtra = trebleBoost;
    const totalGain = Math.max(-12, Math.min(12, baseGain + acGain + knobExtra));
    if (audioCtx) f.gain.setTargetAtTime(totalGain, audioCtx.currentTime, 0.015);
    else f.gain.value = totalGain;
  });
}

function initAudioGraph() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  sourceNode = audioCtx.createMediaElementSource(audio);
  gainNode = audioCtx.createGain();
  compressorNode = audioCtx.createDynamicsCompressor();
  compressorNode.threshold.value = -22;
  compressorNode.knee.value = 18;
  compressorNode.ratio.value = 4;
  compressorNode.attack.value = 0.005;
  compressorNode.release.value = 0.15;
  analyserNode = audioCtx.createAnalyser();
  analyserNode.fftSize = 256;

  let prev = sourceNode;
  EQ_FREQS.forEach((freq, idx) => {
    const f = audioCtx.createBiquadFilter();
    f.type = idx <= 1 ? "lowshelf" : idx >= EQ_FREQS.length - 2 ? "highshelf" : "peaking";
    if (f.type === "peaking") f.Q.value = 1.2;
    f.frequency.value = freq;
    f.gain.value = 0;
    prev.connect(f);
    prev = f;
    eqFilters.push(f);
  });

  prev.connect(compressorNode);
  compressorNode.connect(gainNode);
  gainNode.connect(analyserNode);
  analyserNode.connect(audioCtx.destination);
  gainNode.gain.value = getMainVolumeRatio();
  applyEffectiveEqToAudio();
}

function jsonpRequest(url) {
  return new Promise((resolve, reject) => {
    const cbName = "ad_cb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
    const script = document.createElement("script");
    window[cbName] = data => {
      delete window[cbName];
      script.remove();
      resolve(data);
    };
    script.onerror = () => {
      delete window[cbName];
      script.remove();
      reject(new Error("JSONP request failed"));
    };
    script.src = `${url}&callback=${cbName}`;
    document.body.appendChild(script);
  });
}

async function handleAuth() {
  const email = document.getElementById("authEmail").value.trim();
  const name = document.getElementById("authName").value.trim();
  const accessCode = document.getElementById("authCode").value.trim();
  const errEl = document.getElementById("authError");
  errEl.textContent = "";
  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "auth", email, name, accessCode, deviceId: state.deviceId })
    });
    const data = await res.json();
    if (!data.ok) { errEl.textContent = data.error || "Sign in failed"; return; }
    state.user = data.user;
    localStorage.setItem("admusic_user", JSON.stringify(data.user));
    document.getElementById("authScreen").classList.add("hidden");
    renderProfile();
    loadSongs();
  } catch (_) {
    errEl.textContent = "Network error. Check Apps Script URL.";
  }
}

async function loadSongs() {
  setServerStatus("WAITING");
  const cached = localStorage.getItem("admusic_songs_meta");
  if (cached) {
    try {
      state.allSongs = JSON.parse(cached);
      applyLanguageAndCategoryFilter(false);
    } catch (_) {}
  }
  try {
    const url = `${GAS_WEBAPP_URL}?action=getLibrary&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (!data.ok) {
      if (data.error === "DEVICE_MISMATCH") { alert("Yeh account kisi aur device par login ho gaya hai."); signOut(); }
      else if (data.error && data.error.includes("Unauthorized")) signOut();
      return;
    }
    if (data.broadcast) {
      state.broadcast = data.broadcast;
      localStorage.setItem("admusic_last_broadcast", JSON.stringify(data.broadcast));
      updateBroadcastRedDot();
    }
    state.allSongs = (data.songs || []).map(s => {
      const meta = `${s.album || ""} ${s.category || ""} ${s.title || ""}`;
      return { ...s, language: detectLanguage(meta), category: detectCategory(meta) };
    });
    if (Array.isArray(data.radios) && data.radios.length > 0) {
      const sheetRadios = data.radios.filter(r => r.active !== false);
      const sheetUrls = new Set(sheetRadios.map(r => (r.streamUrl || r.url || "").trim()));
      const extraDefaults = DEFAULT_RADIOS.filter(d => !sheetUrls.has(d.streamUrl.trim()));
      state.radios = [...sheetRadios, ...extraDefaults];
    }
    saveSongsCacheSafely(state.allSongs);
    setServerStatus("READY");
    const isFirstTime = !localStorage.getItem("admusic_pref_done");
    applyLanguageAndCategoryFilter(isFirstTime);
    if (!isFirstTime) restoreLastPlayedTrack();
    if (state.user.role === "ADMIN") loadAdminData();
  } catch (_) {
    if (state.allSongs.length) {
      setServerStatus("READY");
      applyLanguageAndCategoryFilter(!localStorage.getItem("admusic_pref_done"));
    }
  }
}

function saveSongsCacheSafely(songs) {
  const compact = songs.map(s => ({
    id: s.id, title: s.title, artist: s.artist, album: cleanAlbumName(s.album),
    category: s.category, language: s.language, sourceType: s.sourceType,
    fileId: s.fileId, audioUrl: s.sourceType === "CLOUD" ? s.audioUrl : "", coverUrl: s.coverUrl
  }));
  try { localStorage.setItem("admusic_songs_meta", JSON.stringify(compact)); } catch (_) {}
}

async function resolveAudioSrc(song) {
  if (!song) return "";
  const savedBlob = await getBlobFromOfflineDB(song.id);
  if (savedBlob) {
    state.offlineIds.add(song.id);
    if (state.blobCache.has(song.id)) return state.blobCache.get(song.id);
    const localUrl = URL.createObjectURL(savedBlob);
    state.blobCache.set(song.id, localUrl);
    return localUrl;
  }
  if (state.blobCache.has(song.id)) return state.blobCache.get(song.id);
  if (song.sourceType === "CLOUD" && song.audioUrl) return song.audioUrl;

  const url = `${GAS_WEBAPP_URL}?action=streamAudio&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}&fileId=${encodeURIComponent(song.fileId)}`;
  const data = await jsonpRequest(url);
  if (!data.ok) throw new Error(data.error || "Stream failed");
  const blob = await (await fetch(`data:${data.mimeType || "audio/webm"};base64,${data.base64}`)).blob();
  await saveBlobToOfflineDB(song.id, blob);
  const blobUrl = URL.createObjectURL(blob);
  state.blobCache.set(song.id, blobUrl);
  return blobUrl;
}

async function autoCacheCategoryAlbums(tracksPerAlbum = 3) {
  if (!document.getElementById("preloadToggle")?.checked) return;
  const token = ++autoCacheRunToken;
  const albumGroups = {};
  state.songs.forEach(s => {
    const alb = cleanAlbumName(s.album);
    if (!albumGroups[alb]) albumGroups[alb] = [];
    if (albumGroups[alb].length < tracksPerAlbum) albumGroups[alb].push(s);
  });
  for (const song of Object.values(albumGroups).flat()) {
    if (token !== autoCacheRunToken) return;
    if (state.offlineIds.has(song.id)) continue;
    try {
      await resolveAudioSrc(song);
      if (state.serverReady) setServerStatus("READY");
      renderLibrary();
    } catch (_) {}
  }
}

function preloadUpcomingTracks(currentIdx) {
  if (!document.getElementById("preloadToggle")?.checked || !state.songs.length) return;
  clearTimeout(window._preloadTimer);
  window._preloadTimer = setTimeout(() => {
    [1, 2, 3].forEach(offset => {
      const nextSong = state.songs[(currentIdx + offset) % state.songs.length];
      if (nextSong && !state.offlineIds.has(nextSong.id)) {
        resolveAudioSrc(nextSong).then(() => { if (state.serverReady) setServerStatus("READY"); renderLibrary(); }).catch(() => {});
      }
    });
  }, 1500);
}

async function playSongAtIndex(idx) {
  if (idx < 0 || idx >= state.songs.length) return;
  const token = ++state.playToken;
  initAudioGraph();
  if (audioCtx.state === "suspended") await audioCtx.resume();
  applyEffectiveEqToAudio();

  if (!state.isRadioMode && state.activeMode === "music" && state.currentIndex >= 0 && state.currentIndex !== idx) {
    const prevSong = state.songs[state.currentIndex];
    if (prevSong?.id) deleteFromOfflineDB(prevSong.id, false);
  }

  hardStopRadio();
  state.currentIndex = idx;
  state.lastSongIndex = idx;
  state.isRadioMode = false;
  state.activeMode = "music";
  state.radioIndex = -1;
  syncPlayerModeControls(false);
  audio.crossOrigin = "anonymous";
  state.silenceCounter = 0;

  const song = state.songs[idx];
  document.getElementById("playerTitle").textContent = song.title;
  document.getElementById("playerArtist").innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong> • ${cleanAlbumName(song.album)}`;
  const infoBanner = document.getElementById("radioInfoBanner");
  if (infoBanner) infoBanner.style.display = "none";

  updateCoverDisplay(song);
  updateUtilityStates(song);
  renderLibrary();
  renderRadioList();

  try {
    const src = await resolveAudioSrc(song);
    if (token !== state.playToken || state.isRadioMode || state.activeMode !== "music") return;
    audio.src = src;
    await audio.play();
    if (token !== state.playToken || state.isRadioMode || state.activeMode !== "music") { hardStopMusic(); return; }
    document.getElementById("playerArtist").innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">PLAYER READY</strong> • ${song.artist} • ${cleanAlbumName(song.album)}`;
    setPlayingState(true);
    savePlaybackState();
    preloadUpcomingTracks(idx);
  } catch (_) {
    if (token === state.playToken) {
      document.getElementById("playerArtist").textContent = `${song.artist} • Tap Play to Retry`;
      setPlayingState(false);
    }
  }
}

function updateCoverDisplay(song) {
  const img = document.getElementById("playerCoverImg");
  const fb = document.getElementById("playerCoverFallback");
  if (!img || !fb) return;
  fb.textContent = (song.title || "AD").slice(0, 2).toUpperCase();
  if (song.coverUrl) {
    const fallbacks = [...(song.fallbackList || [])];
    img.style.display = "none";
    fb.style.display = "flex";
    img.onload = () => { img.style.display = "block"; fb.style.display = "none"; };
    img.onerror = () => {
      if (fallbacks.length > 0) { img.src = fallbacks.shift(); return; }
      img.style.display = "none";
      fb.style.display = "flex";
    };
    img.src = song.coverUrl;
  } else {
    img.style.display = "none";
    fb.style.display = "flex";
  }
}

function setPlayingState(playing) {
  state.isPlaying = playing;
  document.getElementById("playPauseBtn")?.classList.toggle("playing", playing);
  renderRadioList();
  renderPodcastEpisodes();
  renderLibrary();
  if (playing) startVisualizerLoop();
}

/* ==================== PODCAST MODULE (DRIVE FOLDER SYNC) ==================== */
function togglePodcastUI(_show) {
  document.getElementById("podcastShelfPanel")?.remove();
}

async function fetchPodcastsFromDrive(folderId = PODCAST_FOLDER_ID) {
  if (!state.user) {
    document.getElementById("playerArtist").textContent = "Sign in to load Podcasts";
    return;
  }
  try {
    const url = `${GAS_WEBAPP_URL}?action=listPodcastFolder&folderId=${encodeURIComponent(folderId)}&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (data?.ok && Array.isArray(data.podcasts)) {
      podcastState.items = data.podcasts;
      podcastState.loaded = true;
      renderPodcastEpisodes();
      renderLibrary();
      document.getElementById("playerArtist").textContent = `${data.podcasts.length} episodes ready`;
    } else {
      document.getElementById("playerArtist").textContent = data?.error || "Podcast folder empty";
    }
  } catch (_) {
    document.getElementById("playerArtist").textContent = "Podcast sync failed";
  }
}

function renderPodcastEpisodes() {
  const box = document.getElementById("podcastEpisodesList");
  if (!box) return;
  box.innerHTML = "";
  if (!podcastState.items.length) {
    box.innerHTML = `<div class="muted" style="font-size:12px;padding:6px;">No episodes loaded yet.</div>`;
    return;
  }
  podcastState.items.forEach((ep, idx) => {
    const row = document.createElement("div");
    const active = podcastState.currentIndex === idx && state.activeMode === "podcast";
    row.style.cssText = `padding:8px 10px;border-radius:10px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;background:${active ? "rgba(20,184,166,0.2)" : "rgba(255,255,255,0.04)"};border:1px solid ${active ? "#14b8a6" : "rgba(255,255,255,0.08)"};`;
    row.innerHTML = `<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;padding-right:8px;">${ep.title}</span><span style="color:#14b8a6;">${active && state.isPlaying ? "❚❚" : "▶"}</span>`;
    row.onclick = () => playPodcastAtIndex(idx);
    box.appendChild(row);
  });
}

async function playPodcastAtIndex(idx) {
  const ep = podcastState.items[idx];
  if (!ep) return;
  const token = ++state.playToken;
  initAudioGraph();
  if (audioCtx?.state === "suspended") await audioCtx.resume();
  hardStopRadio();
  state.isRadioMode = false;
  state.activeMode = "podcast";
  podcastState.currentIndex = idx;
  syncPlayerModeControls(false);

  document.getElementById("playerTitle").textContent = ep.title;
  document.getElementById("playerArtist").textContent = "Streaming podcast...";
  updateCoverDisplay({ title: ep.title, coverUrl: ep.coverUrl || "logo.png" });
  renderPodcastEpisodes();
  renderLibrary();

  try {
    const src = await resolveAudioSrc({ id: ep.id, fileId: ep.fileId, sourceType: "DRIVE" });
    if (token !== state.playToken || state.activeMode !== "podcast") return;
    audio.src = src;
    await audio.play();
    setPlayingState(true);
    document.getElementById("playerArtist").textContent = ep.artist || "AD Podcast";
  } catch (_) {
    setPlayingState(false);
    showToast("Episode play failed");
  }
}

/* ==================== LIVE FM RADIO ==================== */
function setRadioStatusBadge(status, subText = "") {
  const artistEl = document.getElementById("playerArtist");
  if (!artistEl) return;
  if (status === "LIVE") artistEl.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">LIVE FM</strong> • ${subText}`;
  else if (status === "CONNECTING") artistEl.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong> • ${subText}`;
  else artistEl.innerHTML = `<span class="ad-status-dot ad-dot-offline"></span><strong style="color:#f87171;">OFFLINE</strong> • ${subText}`;
}

function getVisibleRadios() {
  const base = state.radios.length ? state.radios : DEFAULT_RADIOS;
  const visible = base.filter(r => !state.hiddenRadios.has(r.id || r.name));
  return [
    ...visible.filter(r => state.favoriteRadios.has(r.id || r.name)),
    ...visible.filter(r => !state.favoriteRadios.has(r.id || r.name))
  ];
}

function toggleFavoriteRadio(radKey) {
  if (!radKey) return;
  if (state.favoriteRadios.has(radKey)) state.favoriteRadios.delete(radKey);
  else state.favoriteRadios.add(radKey);
  localStorage.setItem("admusic_fav_radios", JSON.stringify([...state.favoriteRadios]));
  syncPlayerModeControls(state.isRadioMode);
  renderRadioList();
}

function hideRadioStation(e, radId) {
  e.stopPropagation();
  state.hiddenRadios.add(radId);
  localStorage.setItem("admusic_hidden_radios", JSON.stringify([...state.hiddenRadios]));
  renderRadioList();
}

function renderRadioList() {
  const box = document.getElementById("radioListContainer");
  if (!box) return;
  const q = (document.getElementById("radioSearchInput")?.value || "").toLowerCase().trim();
  const list = getVisibleRadios();
  const countBadge = document.getElementById("radioCountBadge");
  if (countBadge) countBadge.textContent = `${list.length} Stations`;
  box.innerHTML = "";

  list.forEach((rad, idx) => {
    if (q && !rad.name.toLowerCase().includes(q) && !(rad.genre || "").toLowerCase().includes(q)) return;
    const isActive = state.isRadioMode && state.radioIndex === idx;
    const radKey = rad.id || rad.name;
    const isLiked = state.favoriteRadios.has(radKey);
    const baseId = rad.id === "rad_23" ? "rad_22" : rad.id;
    const thumb = (rad.logoUrl || `radio-thumbs/${baseId}.webp`).trim();

    const row = document.createElement("div");
    row.className = "track-item" + (isActive ? " now-active" : "");
    row.innerHTML = `
      <img src="${thumb}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0;" onerror="this.style.display='none'" />
      <div class="item-info" style="flex:1;min-width:0;">
        <div class="item-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${rad.name}</div>
        <div class="item-sub">${rad.genre || "Live FM"}</div>
      </div>
      <div class="item-actions" style="display:flex;align-items:center;gap:6px;">
        <button type="button" class="mini-btn fav-rad-btn" style="color:${isLiked ? "#f43f5e" : "#94a3b8"};">${isLiked ? "♥" : "♡"}</button>
        <button type="button" class="mini-btn play-rad-btn">${isActive && !radioAudio.paused ? "❚❚" : "▶"}</button>
        <button type="button" class="mini-btn hide-rad-btn" style="color:#f87171;">✕</button>
      </div>
    `;
    row.onclick = () => playRadioAtIndex(idx);
    row.querySelector(".fav-rad-btn").onclick = e => { e.stopPropagation(); toggleFavoriteRadio(radKey); };
    row.querySelector(".hide-rad-btn").onclick = e => hideRadioStation(e, radKey);
    box.appendChild(row);
  });

  if (state.hiddenRadios.size > 0) {
    const restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.className = "mini-btn";
    restoreBtn.style.cssText = "width:100%;margin-top:10px;padding:10px;color:#38bdf8;";
    restoreBtn.textContent = `↺ Restore ${state.hiddenRadios.size} Hidden Station(s)`;
    restoreBtn.onclick = () => {
      state.hiddenRadios.clear();
      localStorage.removeItem("admusic_hidden_radios");
      renderRadioList();
    };
    box.appendChild(restoreBtn);
  }
}

async function playRadioAtIndex(idx, isAutoSkip = false) {
  const list = getVisibleRadios();
  if (!list.length) return;
  const token = ++state.playToken;
  if (!isAutoSkip) state.radioSkipCount = 0;
  const safeIdx = ((idx % list.length) + list.length) % list.length;
  const rad = list[safeIdx];

  hardStopMusic();
  clearTimeout(window._radioLoadTimer);
  state.isRadioMode = true;
  state.activeMode = "radio";
  state.radioIndex = safeIdx;
  state.currentIndex = -1;
  syncPlayerModeControls(true);

  document.getElementById("playerTitle").textContent = rad.name;
  setRadioStatusBadge("CONNECTING", rad.genre || "Radio");
  updateCoverDisplay({
    title: rad.name,
    coverUrl: rad.logoUrl || `radio-thumbs/${rad.id}.webp`,
    fallbackList: [`radio-thumbs/${rad.id}.png`, `radio-thumbs/${rad.id}.jpg`, "logo.png"]
  });

  radioAudio.volume = Math.max(0, Math.min(1, getMainVolumeRatio()));
  radioAudio.src = rad.streamUrl || rad.url;
  renderLibrary();
  renderRadioList();
  switchTab("playerTab");

  window._radioLoadTimer = setTimeout(() => {
    if (token === state.playToken && state.isRadioMode && state.radioIndex === safeIdx && radioAudio.paused) {
      triggerNextRadioAutoSkip(rad.name, safeIdx);
    }
  }, 6000);

  try {
    await radioAudio.play();
    if (token !== state.playToken || !state.isRadioMode) { hardStopRadio(); return; }
    clearTimeout(window._radioLoadTimer);
    state.radioSkipCount = 0;
    setRadioStatusBadge("LIVE", rad.genre || "Radio");
    setPlayingState(true);
  } catch (_) {
    if (token === state.playToken && state.isRadioMode) {
      clearTimeout(window._radioLoadTimer);
      setPlayingState(false);
      triggerNextRadioAutoSkip(rad.name, safeIdx);
    }
  }
}

function triggerNextRadioAutoSkip(failedName, failedIdx) {
  if (!state.isRadioMode) return;
  const list = getVisibleRadios();
  state.radioSkipCount = (state.radioSkipCount || 0) + 1;
  if (state.radioSkipCount >= list.length) {
    state.radioSkipCount = 0;
    setPlayingState(false);
    setRadioStatusBadge("OFFLINE", "Check Internet Connection");
    return;
  }
  setRadioStatusBadge("OFFLINE", `${failedName} • Skipping next...`);
  playRadioAtIndex(failedIdx + 1, true);
}

/* ==================== ALBUMS & LIBRARY (MUSIC + PODCAST) ==================== */
function cleanAlbumName(raw) {
  if (!raw) return "Singles";
  const parts = String(raw).split(/[\\/]/).map(p => p.trim()).filter(Boolean);
  const shortName = (parts[parts.length - 1] || "Singles").replace(/\[[A-Za-z]{2}-[A-Za-z0-9]{2}\]\s*/g, "").trim() || "Singles";
  return shortName.length > 24 ? shortName.slice(0, 22) + "…" : shortName;
}

if (state.activeMode === "podcast") {
    const episodes = podcastState.items || [];
    const getPodAlbum = ep => cleanAlbumName(ep.album || ep.durationLabel || "Podcasts");

    // 1) Albums sub-tab -> Folders/Series cards
    if (state.subTab === "albums" && !state.selectedAlbum && !query) {
      backBar?.classList.add("hidden");
      const albumMap = new Map();
      episodes.forEach((ep, idx) => {
        const alb = getPodAlbum(ep);
        if (!albumMap.has(alb)) albumMap.set(alb, []);
        albumMap.get(alb).push({ ep, idx });
      });

      if (!albumMap.size) {
        container.innerHTML = `<div class="muted" style="padding:14px;">No podcast folders loaded yet.</div>`;
        return;
      }

      const activePodAlbum =
        podcastState.currentIndex >= 0 && episodes[podcastState.currentIndex]
          ? getPodAlbum(episodes[podcastState.currentIndex])
          : null;

      albumMap.forEach((entries, albumName) => {
        const isAlbumPlaying = activePodAlbum === albumName;
        const row = document.createElement("div");
        row.className = "album-item" + (isAlbumPlaying ? " album-glowing" : "");
        row.innerHTML = `
          <div class="item-info">
            <div class="item-title">📁 ${albumName}</div>
            <div class="item-sub">${entries.length} episodes</div>
          </div>
          <div class="item-actions">
            <button type="button" class="mini-btn play-alb-btn">${isAlbumPlaying && state.isPlaying ? "❚❚" : "▶"}</button>
          </div>
        `;
        row.querySelector(".item-info").onclick = () => {
          state.selectedAlbum = albumName;
          renderLibrary();
        };
        row.querySelector(".play-alb-btn").onclick = e => {
          e.stopPropagation();
          playPodcastAtIndex(entries[0].idx);
          switchTab("playerTab");
        };
        container.appendChild(row);
      });
      return;
    }

    // 2) Inside a selected Podcast folder -> Back bar
    if (state.subTab === "albums" && state.selectedAlbum) {
      backBar?.classList.remove("hidden");
      const t = document.getElementById("activeAlbumTitle");
      if (t) t.textContent = state.selectedAlbum;
    } else {
      backBar?.classList.add("hidden");
    }

    // 3) Episodes list (All Tracks / Search / Selected Folder)
    const filtered = episodes
      .map((ep, idx) => ({ ep, idx }))
      .filter(({ ep }) => {
        const alb = getPodAlbum(ep);
        if (state.subTab === "albums" && state.selectedAlbum && alb !== state.selectedAlbum) return false;
        if (!query) return true;
        return (
          String(ep.title || "").toLowerCase().includes(query) ||
          alb.toLowerCase().includes(query)
        );
      });

    if (!filtered.length) {
      container.innerHTML = `<div class="muted" style="padding:14px;">No podcast episodes found.</div>`;
      return;
    }

    filtered.forEach(({ ep, idx }) => {
      const isCurrent = podcastState.currentIndex === idx;
      const row = document.createElement("div");
      row.className = "track-item" + (isCurrent ? " now-active" : "");
      row.innerHTML = `
        <div class="item-info">
          <div class="item-title">${ep.title}</div>
          <div class="item-sub">${ep.artist || "AD Podcast"} • ${getPodAlbum(ep)}</div>
        </div>
        <button type="button" class="mini-btn">${isCurrent && state.isPlaying ? "❚❚" : "▶"}</button>
      `;
      row.onclick = () => {
        playPodcastAtIndex(idx);
        switchTab("playerTab");
      };
      container.appendChild(row);
    });
    return;
  }
  const currentSong = !state.isRadioMode && state.currentIndex >= 0 ? state.songs[state.currentIndex] : null;
  const activeAlbumName = currentSong ? cleanAlbumName(currentSong.album) : null;

  if (state.subTab === "albums" && !state.selectedAlbum && !query) {
    backBar?.classList.add("hidden");
    const albumMap = new Map();
    state.songs.forEach(s => {
      const name = cleanAlbumName(s.album);
      if (!albumMap.has(name)) albumMap.set(name, []);
      albumMap.get(name).push(s);
    });
    albumMap.forEach((tracks, albumName) => {
      const cover = tracks.find(t => t.coverUrl)?.coverUrl || "";
      const isAlbumPlaying = activeAlbumName === albumName;
      const offlineCnt = tracks.filter(t => state.offlineIds.has(t.id)).length;
      const row = document.createElement("div");
      row.className = "album-item" + (isAlbumPlaying ? " album-glowing" : "");
      row.innerHTML = `
        <img class="item-thumb" src="${cover}" onerror="this.style.visibility='hidden'" />
        <div class="item-info">
          <div class="item-title">📁 ${albumName}</div>
          <div class="item-sub">${tracks.length} tracks • ⬇${offlineCnt}</div>
        </div>
        <div class="item-actions">
          <button type="button" class="mini-btn play-alb-btn">${isAlbumPlaying && state.isPlaying ? "❚❚" : "▶"}</button>
          <button type="button" class="mini-btn dl-alb-btn">⬇</button>
        </div>
      `;
      row.querySelector(".item-info").onclick = () => { state.selectedAlbum = albumName; renderLibrary(); };
      row.querySelector(".play-alb-btn").onclick = e => {
        e.stopPropagation();
        const firstIdx = state.songs.findIndex(s => cleanAlbumName(s.album) === albumName);
        if (firstIdx !== -1) { playSongAtIndex(firstIdx); switchTab("playerTab"); }
      };
      row.querySelector(".dl-alb-btn").onclick = e => { e.stopPropagation(); downloadAlbumOffline(albumName, tracks); };
      container.appendChild(row);
    });
    return;
  }

  if (state.subTab === "albums" && state.selectedAlbum) {
    backBar?.classList.remove("hidden");
    const t = document.getElementById("activeAlbumTitle");
    if (t) t.textContent = state.selectedAlbum;
  } else {
    backBar?.classList.add("hidden");
  }

  let list = state.songs;
  if (state.subTab === "favorites") list = list.filter(s => state.favorites.has(s.id));
  if (state.subTab === "offline") list = list.filter(s => state.offlineIds.has(s.id));
  if (state.subTab === "albums" && state.selectedAlbum) list = list.filter(s => cleanAlbumName(s.album) === state.selectedAlbum);
  if (query) list = list.filter(s => s.title.toLowerCase().includes(query) || (s.artist || "").toLowerCase().includes(query) || cleanAlbumName(s.album).toLowerCase().includes(query));

  list.forEach(song => {
    const globalIdx = state.songs.findIndex(x => x.id === song.id);
    const isCurrent = !state.isRadioMode && globalIdx === state.currentIndex;
    const isOffline = state.offlineIds.has(song.id);
    const row = document.createElement("div");
    row.className = "track-item" + (isCurrent ? " now-active" : "");
    row.innerHTML = `
      <img class="item-thumb" src="${song.coverUrl || ""}" onerror="this.style.visibility='hidden'" />
      <div class="item-info">
        <div class="item-title">${song.title}</div>
        <div class="item-sub">${cleanAlbumName(song.album)} ${isOffline ? "• Ready" : ""}</div>
      </div>
      <div class="item-actions">
        ${isOffline ? `<button type="button" class="mini-btn del-off-btn">🗑</button>` : ""}
        <button type="button" class="mini-btn fav-row-btn">${state.favorites.has(song.id) ? "♥" : "♡"}</button>
      </div>
    `;
    row.querySelector(".item-info").onclick = () => { playSongAtIndex(globalIdx); switchTab("playerTab"); };
    row.querySelector(".fav-row-btn").onclick = () => toggleFavorite(song.id);
    const delBtn = row.querySelector(".del-off-btn");
    if (delBtn) delBtn.onclick = () => removeOfflineSong(song.id);
    container.appendChild(row);
  });
}

async function saveCurrentOffline() {
  if (state.isRadioMode) return;
  const song = state.songs[state.currentIndex];
  if (!song) return;
  if (state.manualOfflineIds.has(song.id)) {
    state.manualOfflineIds.delete(song.id);
    saveManualOfflinePrefs();
    await removeOfflineSong(song.id);
    updateUtilityStates(song);
    return;
  }
  try {
    state.manualOfflineIds.add(song.id);
    saveManualOfflinePrefs();
    await resolveAudioSrc(song);
    updateUtilityStates(song);
    updateOfflineCount();
    renderLibrary();
  } catch (_) {}
}

async function downloadAlbumOffline(albumName, tracks) {
  showToast(`Downloading ${tracks.length} tracks from ${albumName}...`);
  for (const song of tracks) {
    state.manualOfflineIds.add(song.id);
    saveManualOfflinePrefs();
    if (state.offlineIds.has(song.id)) continue;
    try { await resolveAudioSrc(song); } catch (_) {}
  }
  updateOfflineCount();
  renderLibrary();
  showToast(`${albumName} saved offline!`);
}

async function removeOfflineSong(songId) {
  state.manualOfflineIds.delete(songId);
  saveManualOfflinePrefs();
  await deleteFromOfflineDB(songId, true);
  updateOfflineCount();
  renderLibrary();
}

function toggleFavorite(songId) {
  if (!songId) return;
  if (state.favorites.has(songId)) state.favorites.delete(songId);
  else state.favorites.add(songId);
  localStorage.setItem("admusic_favs", JSON.stringify([...state.favorites]));
  if (state.songs[state.currentIndex]) updateUtilityStates(state.songs[state.currentIndex]);
  renderLibrary();
}

function updateUtilityStates(song) {
  document.getElementById("favBtn")?.classList.toggle("active-state", state.favorites.has(song.id));
  document.getElementById("offlineBtn")?.classList.toggle("active-state", state.manualOfflineIds.has(song.id) || state.offlineIds.has(song.id));
}

function initEQUI() {
  const grid = document.getElementById("eqBandsGrid");
  if (!grid || grid.children.length) return;
  EQ_LABELS.forEach((lbl, idx) => {
    const col = document.createElement("div");
    col.className = "eq-band-col";
    col.innerHTML = `<input type="range" min="-12" max="12" step="1" value="0" data-band="${idx}" /><span>${lbl}</span>`;
    col.querySelector("input").oninput = e => {
      initAudioGraph();
      if (audioCtx?.state === "suspended") audioCtx.resume();
      state.eqGains[idx] = Number(e.target.value);
      applyEffectiveEqToAudio();
    };
    grid.appendChild(col);
  });
}

/* ==================== ADMIN & UPLOAD ==================== */
async function uploadNewSong() {
  const title = document.getElementById("upTitle").value.trim();
  const artist = document.getElementById("upArtist").value.trim();
  const album = document.getElementById("upAlbum").value.trim();
  const file = document.getElementById("upFile").files[0];
  const statusEl = document.getElementById("uploadStatus");
  if (!title || !file) { statusEl.textContent = "Please enter Title and select an audio file."; return; }
  statusEl.textContent = "Encoding & uploading...";
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const res = await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "uploadSong", email: state.user.email, title, artist, album,
          sourceType: "DRIVE", fileName: file.name, mimeType: file.type || "audio/webm",
          base64: reader.result.split(",")[1]
        })
      });
      const data = await res.json();
      statusEl.textContent = data.message || data.error;
      if (data.ok) loadSongs();
    } catch (_) {
      statusEl.textContent = "Upload failed.";
    }
  };
  reader.readAsDataURL(file);
}

async function loadAdminData() {
  injectAdminBroadcastBox();
  try {
    const url = `${GAS_WEBAPP_URL}?action=getAdminData&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (!data.ok) return;
    document.getElementById("pendingCount").textContent = data.pendingSongs.length;
    document.getElementById("adminPendingList").innerHTML = data.pendingSongs.map(s => `
      <div class="admin-row">
        <span>${s.title} (${s.uploadedBy})</span>
        <div>
          <button type="button" class="mini-btn" onclick="reviewSong('${s.id}','APPROVE')">✓</button>
          <button type="button" class="mini-btn" onclick="reviewSong('${s.id}','REJECT')">✕</button>
        </div>
      </div>
    `).join("") || `<div class="muted">No pending songs</div>`;
    document.getElementById("adminCodesList").innerHTML = data.codes.map(c => `
      <div class="admin-row">
        <span><strong>${c.code}</strong> (${c.role}) • ${c.usedCount}/${c.maxUses} • ${c.status}</span>
        ${c.status === "ACTIVE" ? `<button type="button" class="mini-btn" onclick="revokeCode('${c.code}')">Revoke</button>` : ""}
      </div>
    `).join("");
    document.getElementById("adminUsersList").innerHTML = data.users.map(u => `
      <div class="admin-row">
        <div><strong>${u.name}</strong> (${u.role})<br/><span class="muted">${u.email} • ${u.status}</span></div>
        <div class="item-actions">
          <button type="button" class="mini-btn" onclick="resetUserDevice('${u.email}')">Reset Dev</button>
          <button type="button" class="mini-btn" onclick="toggleBlockUser('${u.email}','${u.status === "BLOCKED" ? "ACTIVE" : "BLOCKED"}')">${u.status === "BLOCKED" ? "Unblock" : "Block"}</button>
        </div>
      </div>
    `).join("");
  } catch (_) {}
}

window.reviewSong = async (songId, decision) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "reviewSong", email: state.user.email, songId, decision })
  });
  loadAdminData(); loadSongs();
};
window.revokeCode = async code => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageCode", email: state.user.email, subAction: "REVOKE", code })
  });
  loadAdminData();
};
window.resetUserDevice = async targetEmail => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageUser", subAction: "RESET_DEVICE", email: state.user.email, targetEmail })
  });
  showToast(`Device reset for ${targetEmail}`);
  loadAdminData();
};
window.toggleBlockUser = async (targetEmail, status) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageUser", email: state.user.email, targetEmail, status })
  });
  showToast(`User ${targetEmail} set to ${status}`);
  loadAdminData();
};

function setPlayerMode(mode) {
  state.activeMode = mode;
  document.querySelectorAll("#adMode4Bar .ad-mode-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
  if (typeof toggleEbookUI === "function") toggleEbookUI(mode === "ebook");
  const infoBanner = document.getElementById("radioInfoBanner");

  if (mode === "radio") {
    togglePodcastUI(false);
    hardStopMusic();
    playRadioAtIndex(state.radioIndex >= 0 ? state.radioIndex : 0);
    return;
  }

  hardStopRadio();
  state.isRadioMode = false;
  syncPlayerModeControls(false);
  if (infoBanner) infoBanner.style.display = "none";

  if (mode === "podcast") {
    hardStopMusic();
    setPlayingState(false);
    togglePodcastUI(true);
    document.getElementById("playerTitle").textContent = "Podcast Mode";
    document.getElementById("playerArtist").textContent = podcastState.loaded ? `${podcastState.items.length} episodes ready` : "Loading folder episodes...";
    renderPodcastEpisodes();
    renderLibrary();
    fetchPodcastsFromDrive(PODCAST_FOLDER_ID);
    return;
  }

  togglePodcastUI(false);
  if (mode === "ebook") {
    hardStopMusic();
    setPlayingState(false);
    renderLibrary();
    if (typeof renderEbookList === "function") renderEbookList();
    showToast("E-Book mode active");
    return;
  }

  if (state.songs.length) playSongAtIndex(state.lastSongIndex >= 0 ? state.lastSongIndex : 0);
  else {
    document.getElementById("playerTitle").textContent = "Select a Track";
    document.getElementById("playerArtist").textContent = "AD Music Library";
    setPlayingState(false);
    renderLibrary();
  }
}

/* ==================== EVENT BINDINGS (SINGLE OWNER, NULL-SAFE) ==================== */
function bindEvents() {
  document.getElementById("authSubmitBtn")?.addEventListener("click", handleAuth);
  document.querySelectorAll(".nav-tab").forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });
  document.querySelectorAll(".sub-tab").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".sub-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.subTab = btn.dataset.sub;
      state.selectedAlbum = null;
      renderLibrary();
    };
  });
  document.getElementById("backToAlbumsBtn")?.addEventListener("click", () => { state.selectedAlbum = null; renderLibrary(); });
  document.getElementById("searchInput")?.addEventListener("input", renderLibrary);
  document.getElementById("resyncQuickBtn")?.addEventListener("click", () => {
    if (state.activeMode === "podcast") fetchPodcastsFromDrive(PODCAST_FOLDER_ID);
    else loadSongs();
  });
  document.getElementById("radioSearchInput")?.addEventListener("input", renderRadioList);

  radioAudio.onerror = () => {
    if (state.isRadioMode && state.radioIndex >= 0) {
      clearTimeout(window._radioLoadTimer);
      const rad = getVisibleRadios()[state.radioIndex];
      triggerNextRadioAutoSkip(rad ? rad.name : "Station", state.radioIndex);
    }
  };
  radioAudio.onplaying = () => {
    clearTimeout(window._radioLoadTimer);
    state.radioSkipCount = 0;
    if (state.isRadioMode && state.radioIndex >= 0) {
      const rad = getVisibleRadios()[state.radioIndex];
      if (rad) setRadioStatusBadge("LIVE", rad.genre || "Radio");
      setPlayingState(true);
    }
  };

  document.querySelectorAll("#adMode4Bar .ad-mode-pill").forEach(btn => {
    btn.onclick = () => setPlayerMode(btn.dataset.mode);
  });

  document.getElementById("autoDjBtn")?.addEventListener("click", () => {
    state.autoDjEnabled = !state.autoDjEnabled;
    localStorage.setItem("ad_music_autodj", state.autoDjEnabled ? "1" : "0");
    syncAutoDjBtnUI();
    showToast(state.autoDjEnabled ? "Auto-DJ Smart Queue ON" : "Auto-DJ OFF");
  });

  document.getElementById("playPauseBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) {
      hardStopMusic();
      if (radioAudio.paused) radioAudio.play().then(() => setPlayingState(true));
      else { clearTimeout(window._radioLoadTimer); radioAudio.pause(); setPlayingState(false); }
      return;
    }
    if (state.activeMode === "podcast") {
      if (podcastState.currentIndex === -1 && podcastState.items.length) { playPodcastAtIndex(0); return; }
      if (!audio.src && podcastState.items[podcastState.currentIndex]) { playPodcastAtIndex(podcastState.currentIndex); return; }
      if (audio.paused) audio.play().then(() => setPlayingState(true));
      else { audio.pause(); setPlayingState(false); }
      return;
    }
    hardStopRadio();
    if (state.currentIndex === -1 && state.songs.length) { playSongAtIndex(0); return; }
    if (!audio.src && state.songs[state.currentIndex]) { playSongAtIndex(state.currentIndex); return; }
    if (audio.paused) audio.play().then(() => setPlayingState(true));
    else { audio.pause(); savePlaybackState(); setPlayingState(false); }
  });

  document.getElementById("prevBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) { playRadioAtIndex(state.radioIndex - 1); return; }
    if (state.activeMode === "podcast") {
      if (!podcastState.items.length) return;
      playPodcastAtIndex((podcastState.currentIndex - 1 + podcastState.items.length) % podcastState.items.length);
      return;
    }
    if (!state.songs.length) return;
    playSongAtIndex((state.currentIndex - 1 + state.songs.length) % state.songs.length);
  });
  document.getElementById("nextBtn")?.addEventListener("click", playNextTrack);
  document.getElementById("rew10Btn")?.addEventListener("click", () => { if (!state.isRadioMode) audio.currentTime = Math.max(0, audio.currentTime - 10); });
  document.getElementById("fwd10Btn")?.addEventListener("click", () => { if (!state.isRadioMode) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });

  document.getElementById("shuffleBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) return;
    state.shuffle = !state.shuffle;
    document.getElementById("shuffleBtn")?.classList.toggle("active-state", state.shuffle);
  });
  document.getElementById("loopBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) return;
    state.loop = !state.loop;
    audio.loop = state.loop;
    document.getElementById("loopBtn")?.classList.toggle("active-state", state.loop);
  });
  document.getElementById("favBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) {
      const rad = getVisibleRadios()[state.radioIndex];
      if (rad) toggleFavoriteRadio(rad.id || rad.name);
      return;
    }
    const s = state.songs[state.currentIndex];
    if (s) toggleFavorite(s.id);
  });
  document.getElementById("offlineBtn")?.addEventListener("click", saveCurrentOffline);

  const mainVol = getMainVolumeSlider();
  if (mainVol) {
    mainVol.addEventListener("input", e => {
      initAudioGraph();
      applyVolumeEverywhere(e.target.value);
    });
  }
  document.getElementById("volToggleBtn")?.addEventListener("click", () => {
    if (mainVol) {
      const nextVal = Number(mainVol.value) > 0 ? 0 : 100;
      applyVolumeEverywhere(nextVal);
      showToast(nextVal === 0 ? "Muted" : "Volume 100%");
    }
  });

  const seekSlider = document.getElementById("seekSlider");
  if (seekSlider) {
    seekSlider.oninput = () => { if (!state.isRadioMode && audio.duration) audio.currentTime = (seekSlider.value / 100) * audio.duration; };
  }

  audio.ontimeupdate = () => {
    if (!seekSlider) return;
    if (state.isRadioMode) {
      seekSlider.value = 100;
      document.getElementById("currentTime").textContent = "LIVE";
      document.getElementById("totalTime").textContent = "FM";
      return;
    }
    if (!audio.duration) return;
    seekSlider.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById("currentTime").textContent = formatTime(audio.currentTime);
    document.getElementById("totalTime").textContent = formatTime(audio.duration);
    if (Math.floor(audio.currentTime) % 3 === 0) savePlaybackState();
  };
  audio.onpause = savePlaybackState;
  audio.onended = () => { if (!state.loop && !state.isRadioMode) playNextTrack(); };

  document.getElementById("eqMasterToggle")?.addEventListener("change", () => { initAudioGraph(); applyEffectiveEqToAudio(); });
  document.getElementById("fxMasterToggle")?.addEventListener("change", () => { initAudioGraph(); applyEffectiveEqToAudio(); });

  document.querySelectorAll(".eq-preset-btn").forEach(btn => {
    btn.onclick = () => {
      initAudioGraph();
      if (audioCtx?.state === "suspended") audioCtx.resume();
      document.querySelectorAll(".eq-preset-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const gains = EQ_PRESETS[btn.dataset.preset] || EQ_PRESETS.normal;
      state.eqGains = [...gains];
      document.querySelectorAll("#eqBandsGrid input").forEach((inp, i) => { inp.value = gains[i]; });
      applyEffectiveEqToAudio();
    };
  });

  document.getElementById("tempoSlider")?.addEventListener("input", e => {
    audio.playbackRate = Number(e.target.value);
    const tv = document.getElementById("tempoVal");
    if (tv) tv.textContent = e.target.value + "x";
  });
  document.getElementById("compSlider")?.addEventListener("input", e => {
    initAudioGraph();
    const v = Number(e.target.value);
    const cv = document.getElementById("compVal");
    if (cv) cv.textContent = v;
    compressorNode.ratio.value = Math.max(1, v * 1.5);
  });

  document.querySelectorAll(".ac-btn").forEach(btn => {
    btn.onclick = () => {
      initAudioGraph();
      if (audioCtx?.state === "suspended") audioCtx.resume();
      document.querySelectorAll(".ac-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeAcousticMode = btn.dataset.ac || "pure";
      state.acousticGains = [...(ACOUSTIC_PRESETS[state.activeAcousticMode] || ACOUSTIC_PRESETS.pure)];
      applyEffectiveEqToAudio();
    };
  });

  document.querySelectorAll(".dot").forEach(d => { d.onclick = () => setAccentColor(d.dataset.color); });
  document.getElementById("uploadSongBtn")?.addEventListener("click", uploadNewSong);
  document.getElementById("signOutBtn")?.addEventListener("click", signOut);
  document.getElementById("clearOfflineBtn")?.addEventListener("click", async () => {
    try {
      const db = await openOfflineDB();
      db.transaction(DB_STORE, "readwrite").objectStore(DB_STORE).clear();
    } catch (_) {}
    state.offlineIds.clear();
    state.manualOfflineIds.clear();
    saveManualOfflinePrefs();
    localStorage.setItem("admusic_offline_ids", "[]");
    updateOfflineCount();
    renderLibrary();
    showToast("Offline cache cleared");
  });

  document.getElementById("syncDriveBtn")?.addEventListener("click", async () => {
    const msg = document.getElementById("syncStatusMsg");
    if (msg) msg.textContent = "Syncing .webm & .webp from Drive...";
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "syncDriveFolder", email: state.user.email })
    });
    const data = await res.json();
    if (msg) msg.textContent = data.message || data.error;
    if (data.ok) loadSongs();
  });

  document.getElementById("genCodeBtn")?.addEventListener("click", async () => {
    const btn = document.getElementById("genCodeBtn");
    const input = document.getElementById("newCodeInput");
    const role = document.getElementById("newCodeRole").value;
    const finalCode = (input.value.trim() || ("AD-" + Math.random().toString(36).substring(2, 8).toUpperCase())).toUpperCase();
    btn.disabled = true; btn.textContent = "Saving...";
    try {
      await fetch(GAS_WEBAPP_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "manageCode", email: state.user.email, subAction: "CREATE", code: finalCode, role, maxUses: 1 })
      });
      input.value = "";
      showToast(`Generated: ${finalCode}`);
      loadAdminData();
    } finally {
      btn.disabled = false; btn.textContent = "Generate";
    }
  });
}

function playNextTrack() {
  if (state.isRadioMode) { playRadioAtIndex(state.radioIndex + 1); return; }
  if (state.activeMode === "podcast") {
    if (!podcastState.items.length) return;
    playPodcastAtIndex((podcastState.currentIndex + 1) % podcastState.items.length);
    return;
  }
  if (!state.songs.length) return;
  if (state.autoDjEnabled && !state.shuffle && state.songs.length > 1) {
    const smartIdx = pickSmartNextSong();
    if (smartIdx !== -1) { playSongAtIndex(smartIdx); return; }
  }
  const next = state.shuffle ? Math.floor(Math.random() * state.songs.length) : (state.currentIndex + 1) % state.songs.length;
  playSongAtIndex(next);
}

function pickSmartNextSong() {
  if (!Array.isArray(state.songs) || state.songs.length <= 1) return -1;
  const current = state.songs[state.currentIndex];
  if (!current) return (state.currentIndex + 1) % state.songs.length;
  if (current.id) {
    recentAutoDjHistory.push(current.id);
    if (recentAutoDjHistory.length > 6) recentAutoDjHistory.shift();
  }
  const curLang = (current.language || "").toLowerCase();
  const curCat = (current.category || "").toLowerCase();
  let bestScore = -999, candidates = [];
  state.songs.forEach((s, idx) => {
    if (idx === state.currentIndex) return;
    let score = 0;
    if (curLang && (s.language || "").toLowerCase() === curLang) score += 5;
    if (curCat && (s.category || "").toLowerCase() === curCat) score += 4;
    if (recentAutoDjHistory.includes(s.id)) score -= 12;
    score += Math.random() * 2.5;
    if (score > bestScore) { bestScore = score; candidates = [idx]; }
    else if (Math.abs(score - bestScore) < 0.5) candidates.push(idx);
  });
  return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : -1;
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === tabId));
}

function renderProfile() {
  if (!state.user) return;
  document.getElementById("profName").textContent = state.user.name;
  document.getElementById("profEmail").textContent = state.user.email;
  document.getElementById("profRoleBadge").textContent = state.user.role;
  document.getElementById("adminSection")?.classList.toggle("hidden", state.user.role !== "ADMIN");
  updateOfflineCount();
  ensureVersionDisplay();
}

function updateOfflineCount() {
  const el = document.getElementById("offlineCountStat");
  if (el) el.textContent = state.offlineIds.size;
}

function setAccentColor(hex) {
  document.documentElement.style.setProperty("--accent", hex);
  localStorage.setItem("admusic_accent", hex);
}

async function signOut() {
  if (state.user) {
    try {
      await fetch(GAS_WEBAPP_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "manageUser", subAction: "SELF_SIGNOUT", email: state.user.email, deviceId: state.deviceId })
      });
    } catch (_) {}
  }
  localStorage.removeItem("admusic_user");
  location.reload();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function showToast(text) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = text;
  t.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
}

/* ==================== 360° CIRCULAR VISUALIZER ==================== */
let visCanvas, visCtx, visAnimId, visPhase = 0;

function initCircularVisualizer() {
  const coverImg = document.getElementById("playerCoverImg");
  const coverFb = document.getElementById("playerCoverFallback");
  if (!coverImg || !coverFb || document.getElementById("visualizerRingCanvas")) return;
  const parent = coverImg.parentElement;
  parent.style.cssText = "position:relative;width:260px;height:260px;margin:4px auto;background:transparent!important;border:none!important;box-shadow:none!important;overflow:visible!important;";
  [coverImg, coverFb].forEach(el => {
    el.style.cssText = "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:152px;height:152px;border-radius:50%;object-fit:cover;z-index:2;margin:0;box-shadow:0 0 24px rgba(0,245,212,0.35),0 0 36px rgba(168,85,247,0.35);border:2.5px solid rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;";
  });
  coverImg.style.display = "none";
  visCanvas = document.createElement("canvas");
  visCanvas.id = "visualizerRingCanvas";
  visCanvas.width = 290;
  visCanvas.height = 290;
  visCanvas.style.cssText = "position:absolute;width:270px;height:270px;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1;pointer-events:none;";
  parent.insertBefore(visCanvas, coverImg);
  visCtx = visCanvas.getContext("2d");
  drawStaticRing();
}

function drawStaticRing() {
  if (!visCtx) return;
  visCtx.clearRect(0, 0, 290, 290);
  const grad = visCtx.createLinearGradient(30, 145, 260, 145);
  grad.addColorStop(0, "#00f5d4");
  grad.addColorStop(0.5, "#38bdf8");
  grad.addColorStop(1, "#a855f7");
  visCtx.beginPath();
  visCtx.arc(145, 145, 85, 0, Math.PI * 2);
  visCtx.strokeStyle = grad;
  visCtx.lineWidth = 2.5;
  visCtx.stroke();
}

function startVisualizerLoop() {
  if (visAnimId) cancelAnimationFrame(visAnimId);
  const bars = 80;
  const freqData = analyserNode ? new Uint8Array(analyserNode.frequencyBinCount) : null;
  function renderFrame() {
    if (!state.isPlaying) { drawStaticRing(); visAnimId = null; return; }
    visCtx.clearRect(0, 0, 290, 290);
    visPhase += 0.085;
    if (!state.isRadioMode && analyserNode && freqData) analyserNode.getByteFrequencyData(freqData);
    const grad = visCtx.createLinearGradient(30, 145, 260, 145);
    grad.addColorStop(0, "#00f5d4");
    grad.addColorStop(0.5, "#818cf8");
    grad.addColorStop(1, "#a855f7");
    visCtx.beginPath();
    visCtx.arc(145, 145, 83, 0, Math.PI * 2);
    visCtx.strokeStyle = grad;
    visCtx.lineWidth = 2.5;
    visCtx.stroke();
    visCtx.lineCap = "round";
    visCtx.lineWidth = 2.6;
    for (let i = 0; i < bars; i++) {
      const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
      const mirrorIdx = i < bars / 2 ? i : bars - i;
      const barHeight = !state.isRadioMode && freqData
        ? 5 + ((freqData[Math.floor((mirrorIdx / (bars / 2)) * (freqData.length * 0.65))] || 0) / 255) * 40
        : 5 + Math.abs(Math.sin(mirrorIdx * 0.42 + visPhase)) * 30;
      visCtx.beginPath();
      visCtx.moveTo(145 + Math.cos(angle) * 87, 145 + Math.sin(angle) * 87);
      visCtx.lineTo(145 + Math.cos(angle) * (87 + barHeight), 145 + Math.sin(angle) * (87 + barHeight));
      visCtx.stroke();
    }
    visAnimId = requestAnimationFrame(renderFrame);
  }
  renderFrame();
}

/* ==================== ROTARY KNOBS (BASS & TREBLE) ==================== */
(function initRotaryKnobs() {
  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }
  function describeArc(cx, cy, r, startAngle, endAngle) {
    if (Math.abs(endAngle - startAngle) < 0.5) return "";
    const s = polarToCartesian(cx, cy, r, startAngle);
    const e = polarToCartesian(cx, cy, r, endAngle);
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${Math.abs(endAngle - startAngle) > 180 ? 1 : 0} ${endAngle > startAngle ? 1 : 0} ${e.x} ${e.y}`;
  }
  function setupKnob(unitId, dotId, arcId, valId, onChangeDb) {
    const unit = document.getElementById(unitId), dot = document.getElementById(dotId), arc = document.getElementById(arcId), valEl = document.getElementById(valId);
    if (!unit || !dot || !arc) return;
    function render(db) {
      const clamped = Math.max(-10, Math.min(10, Math.round(db)));
      const deg = (clamped / 10) * 135;
      dot.style.transform = `translateX(-50%) rotate(${deg}deg)`;
      arc.setAttribute("d", describeArc(70, 70, 56, -135, deg));
      if (valEl) valEl.textContent = `${clamped > 0 ? "+" : ""}${clamped} dB`;
      onChangeDb(clamped);
    }
    render(0);
    let drag = false;
    const handle = (x, y) => {
      const r = unit.querySelector(".eq-knob-ring-wrap").getBoundingClientRect();
      let a = (Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180) / Math.PI + 90;
      if (a > 180) a -= 360;
      render((Math.max(-135, Math.min(135, a)) / 135) * 10);
    };
    unit.addEventListener("pointerdown", e => { drag = true; unit.setPointerCapture(e.pointerId); handle(e.clientX, e.clientY); });
    unit.addEventListener("pointermove", e => { if (drag) handle(e.clientX, e.clientY); });
    unit.addEventListener("pointerup", () => { drag = false; });
    unit.addEventListener("pointercancel", () => { drag = false; });
  }
  document.addEventListener("DOMContentLoaded", () => {
    setupKnob("bassKnobUnit", "bassDot", "bassArcPath", "bassDbVal", db => { initAudioGraph(); state.bassDb = db; applyEffectiveEqToAudio(); });
    setupKnob("trebleKnobUnit", "trebleDot", "trebleArcPath", "trebleDbVal", db => { initAudioGraph(); state.trebleDb = db; applyEffectiveEqToAudio(); });
  });
})();

/* ==================== RINGTONE CUTTER + EQ PRO EXTRAS ==================== */
(function initExtras() {
  function openRingtoneCutterModal() {
    if (state.isRadioMode) { showToast("Switch to Music mode to cut ringtone"); return; }
    const song = state.songs?.[state.currentIndex];
    if (!song || !audio.src || !audio.duration) { showToast("Play a song first"); return; }
    document.getElementById("adRingtoneModal")?.remove();
    const modal = document.createElement("div");
    modal.id = "adRingtoneModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99996;background:rgba(4,7,18,0.88);display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML = `
      <div style="width:100%;max-width:360px;background:#100c24;border:1px solid rgba(168,85,247,0.45);border-radius:18px;padding:18px;color:#fff;">
        <h3 style="margin:0 0 10px;">✂️ Ringtone Cutter</h3>
        <div style="font-size:12px;color:#38bdf8;margin-bottom:12px;">${song.title}</div>
        <button id="rtCloseBtn" type="button" class="btn-primary full-w">Close</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById("rtCloseBtn").onclick = () => modal.remove();
  }

  function injectRingtoneBtn() {
    const offlineBtn = document.getElementById("offlineBtn");
    if (!offlineBtn || document.getElementById("ringtoneCutBtn")) return;
    const btn = offlineBtn.cloneNode(false);
    btn.id = "ringtoneCutBtn";
    btn.title = "Cut Ringtone";
    btn.innerHTML = "✂️";
    btn.style.fontSize = "15px";
    offlineBtn.parentElement.insertBefore(btn, offlineBtn.nextSibling);
    btn.onclick = openRingtoneCutterModal;
  }

  function injectEqExtras() {
    const eqTab = document.getElementById("eqTab");
    if (!eqTab || document.getElementById("eqVolCloneCard")) return;
    const card = document.createElement("div");
    card.id = "eqVolCloneCard";
    card.className = "card";
    card.innerHTML = `
      <h3>Master Volume & Boost</h3>
      <div style="display:flex;justify-content:space-between;font-size:12px;"><span>Volume</span><span id="eqCloneVolVal">100%</span></div>
      <input type="range" id="eqCloneVolSlider" min="0" max="100" value="100" style="width:100%;" />
      <div id="eqCloneBoostWrap" style="margin-top:10px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;"><span>Boost</span><span id="eqCloneBoostVal">100%</span></div>
        <input type="range" id="eqCloneBoostSlider" min="100" max="200" value="100" style="width:100%;" />
      </div>
    `;
    eqTab.appendChild(card);
    document.getElementById("eqCloneVolSlider").oninput = e => { initAudioGraph(); applyVolumeEverywhere(e.target.value); };
    document.getElementById("eqCloneBoostSlider").oninput = e => { initAudioGraph(); applyVolumeEverywhere(e.target.value); };
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectRingtoneBtn();
    injectEqExtras();
  });
})();
async function saveCurrentOffline() {
  if (state.isRadioMode) return;
  if (state.activeMode === "podcast") {
    const ep = podcastState?.items?.[podcastState.currentIndex];
    if (!ep) return;
    await resolveAudioSrc({ id: ep.id, fileId: ep.fileId, sourceType: "DRIVE" });
    updateOfflineCount();
    showToast("Podcast saved offline");
    return;
  }
  const song = state.songs?.[state.currentIndex];
  if (!song) return;
  if (state.manualOfflineIds?.has(song.id)) {
    state.manualOfflineIds.delete(song.id);
    saveManualOfflinePrefs();
    await removeOfflineSong(song.id);
    updateUtilityStates(song);
    return;
  }
  state.manualOfflineIds?.add(song.id);
  saveManualOfflinePrefs?.();
  await resolveAudioSrc(song);
  updateUtilityStates?.(song);
  updateOfflineCount();
  renderLibrary?.();
}
