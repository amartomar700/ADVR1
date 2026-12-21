/**
 * AD Music PWA — Complete Engine v7.1.2 (Clean Single-File Release)
 * Updates included:
 * 1. Always shows all 36 Radio Stations in Radio Tab (independent of Music language filter) + Liked Radio stations pinned to top.
 * 2. Radio Mode Clean Controls: Hides Boost (100-200%), Repeat, Shuffle, Download & -10s/+10s in Radio mode; keeps only single 0-100% Volume & Favorite (♥).
 * 3. True Music-Only 10-Band Equalizer & Acoustic FX: Lowshelf/Highshelf + Peaking filters, Acoustic mode EQ curves, and Master EQ toggle with clean standard levels (Music only).
 * 4. Preserves all v6.0.0 features: Sliding-window offline cache, album Play/Download, Settings Bell + Red Dot, Info Modal, 360° Visualizer & Single-Device Auth.
 */

const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwSr-j8h-BR8mgzU2c-9K0yuLokz7qcTAV8uxsW3ih8XLOADPCamdIg6OxIt7sNsZqQ/exec";
const APP_VERSION = "v7.1.2";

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

  const savedAccent = localStorage.getItem("admusic_accent");
  if (savedAccent) setAccentColor(savedAccent);

  if (!state.user) {
    document.getElementById("authScreen").classList.remove("hidden");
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
    #toast {
      top: 64px !important;
      bottom: auto !important;
      pointer-events: none !important;
      z-index: 9999 !important;
    }
    .album-item {
      transition: transform 0.18s ease, box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease;
    }
    .album-item:active { transform: scale(0.98); }
    .album-item.album-glowing {
      background: linear-gradient(135deg, rgba(0, 245, 212, 0.16), rgba(168, 85, 247, 0.16)) !important;
      border: 1.5px solid #00f5d4 !important;
      box-shadow: 0 0 18px rgba(0, 245, 212, 0.35), inset 0 0 12px rgba(168, 85, 247, 0.2) !important;
    }
    .play-alb-btn.btn-clicked {
      transform: scale(1.22);
      background: #00f5d4 !important;
      color: #041019 !important;
      box-shadow: 0 0 14px #00f5d4;
    }
    .ad-status-dot {
      display: inline-block;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      margin-right: 7px;
      vertical-align: middle;
    }
    .ad-dot-live {
      background: #22c55e;
      box-shadow: 0 0 8px #22c55e, 0 0 14px #22c55e;
      animation: adPulseGreen 1.4s infinite ease-out;
    }
    .ad-dot-connecting {
      background: #facc15;
      box-shadow: 0 0 8px #facc15;
      animation: adBlinkYellow 0.75s infinite alternate ease-in-out;
    }
    .ad-dot-offline {
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444, 0 0 14px #ef4444;
      animation: adPulseRed 1s infinite ease-in-out;
    }
    @keyframes adPulseGreen {
      0%   { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.75); transform: scale(1); }
      70%  { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); transform: scale(1.12); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); transform: scale(1); }
    }
    @keyframes adBlinkYellow {
      0%   { opacity: 0.35; transform: scale(0.85); }
      100% { opacity: 1; transform: scale(1.15); }
    }
    @keyframes adPulseRed {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%      { opacity: 0.45; transform: scale(0.9); }
    }
    .ad-chip-bar {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding: 6px 2px 10px;
      scrollbar-width: none;
    }
    .ad-chip-bar::-webkit-scrollbar { display: none; }
    .ad-chip {
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.06);
      color: #cbd5e1;
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: all 0.2s ease;
    }
    .ad-chip.active {
      background: linear-gradient(135deg, #00f5d4, #0284c7);
      color: #041019;
      border-color: #00f5d4;
      box-shadow: 0 0 12px rgba(0, 245, 212, 0.35);
    }
  `;
  document.head.appendChild(style);
}

/* ==================== RADIO VS MUSIC PLAYER UI VISIBILITY ==================== */
function syncPlayerModeControls(isRadio) {
  ["loopBtn", "shuffleBtn", "offlineBtn", "rew10Btn", "fwd10Btn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isRadio ? "none" : "";
  });

  const boostLine = document.getElementById("boostLine");
  const boostSlider = document.getElementById("boostSlider");
  if (boostLine) {
    if (isRadio) {
      boostLine.classList.remove("unlocked");
      boostLine.style.display = "none";
    } else {
      boostLine.classList.add("unlocked");
      boostLine.style.display = "flex";
    }
  }
  if (boostSlider && !isRadio) {
    boostSlider.disabled = false;
    boostSlider.min = "100";
    boostSlider.max = "200";
  }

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
      
