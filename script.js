const firebaseConfig = {
    apiKey: "AIzaSyBCqgbwZIlafQwGbyCtbHfg62T8A4AZJKI",
    authDomain: "doubledown-kdw.firebaseapp.com",
    databaseURL: "https://doubledown-kdw-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "doubledown-kdw",
    storageBucket: "doubledown-kdw.firebasestorage.app",
    messagingSenderId: "497898837345",
    appId: "1:497898837345:web:ed1f38ca92b2b5dd71a120"
};

const PASSWORD_SALT_PREFIX = 'ddkdw';

const DEFAULT_USERS = [
    { name: '김단우', username: 'KIMDANWOO24', password: '4aad2d89bae4b81a3aae373f4e742b51c91fec105d18cff5c81be93b8363c552', ownerView: 'DwAcVkNQXEo=', role: 'owner' },
    { name: '이서윤', username: '냥냥이', password: '8c99d4348de0d4d493137ba52c5b354f318fc585222ee3619d2cf7daa8361f83', ownerView: 'VVBaVkdW', role: 'admin' },
    { name: '황지훈', username: 'Jihoon0530', password: 'd30fa04c62b5672776c8093aaca7d702b28b9ae81381e16c061ba06b3c0bdb74', ownerView: 'VVZYUEZWV18=', role: 'admin' },
    { name: '이서연', username: '소브', password: '41bb6e3989ddf4da133395eb63806b45fb85e160e67e264e16b69c8082ae94ec', ownerView: 'BwUGARsHBQYBGw==', role: 'admin' },
    { name: '기연서', username: '기연서', password: '6fefe264ad05c339a7136bdd1035602a6b97ef5e5ab1a883989f062b8f0b060f', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '김가현', username: '김가현', password: '3a3307bf6752e14ad67c4330e1566c786a08028d6012d90776ee3adb8faf9539', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '김민서', username: '김민서', password: '611ed1036ebbb709f70b50b2f3e986133d6326f2eee16c91fcd9b4f8c97d8d6c', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '김정후', username: '김정후', password: '5b0687632e11b3a6ce1c94cdbe89eb44af1b60256dd6a2f286565f595a67dcd4', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '김지유', username: '김지유', password: '31bc018739cef4aa24b35a3e5952a5ab4786e076d23a21d164928736e40b5575', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '박세연', username: '박세연', password: '167b28e172f53eb96337683d454425b627543d2fc943e4b8aa8b1ac4ecdabaa6', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '박정우', username: '박정우', password: 'af46e467f6769fefe5180318a73758e5968f368be973a7579aae3e0bb4512aa8', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '박준우', username: '박준우', password: 'a2b1bc7d39f8ab3258b740334bcdbdb6d91ca170cc8aab2fcee52463ce62882f', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '박혜민', username: '박혜민', password: '148227c2cbd598ced98577123bc130a0f7cc2c9229b6fe8c3231fc706bb16db9', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '변주원', username: '변주원', password: '121507e3914621800e5aa3296918fcc74b59ade0ed25c7eee5f646fc4c6c2c62', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '시카츠미아', username: '시카츠미아', password: '5dd57721d9a61edf2b27a9b996687d2133c241daa56fc7c5428b9efacddda029', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '신연재', username: '신연재', password: '777b827eb66adb907d1598725cc1039ef54d089909071bb72ba22a51f46d7649', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '이준명', username: '이준명', password: 'd46bf2794f896b493afcf8e8b3fdbca781521c3ded7585eb503b75795cfe09d0', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '황선하', username: '황선하', password: 'a8b8e20eb482e7f17ec9f95b4eb3967d15a37f64d74107d5ce67e780958fdbf3', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true },
    { name: '황지성', username: '황지성', password: 'd1c31688b9d8cd075d5185c9e9efb0b760ecafc4f221a91bd1b8c6dba0713455', ownerView: 'CABaVkRQ', role: 'user', mustChangePassword: true }
];

const isFirebaseEnabled =
    typeof firebase !== 'undefined' &&
    Boolean(firebaseConfig.databaseURL) &&
    !firebaseConfig.databaseURL.includes('여기에');

const TURN_LIMIT_MS = 15000;
const TOTAL_GAME_LIMIT_MS = 180000;
const MAX_WRONG_STREAK = 5;
const HANBANG_PROTECT_WORDS = 5;
const MIN_PROTECT_FOLLOWUP_WORDS = 20;
const MIN_STARTER_CHAR_WORDS = 300;
const SAME_END_FORFEIT_STREAK = 5;
const DOUBLED_WORD_FORFEIT_COUNT = 3;
const AUTO_CLOSE_DELAY_MS = 3500;
const DICE_EXIT_DELAY_MS = 2500;
const CRED_REVEAL_MS = 5000;

let db = null;
let usersCache = [];
let onlineCache = {};
let ownerPresenceCache = {};
let userStatsCache = {};
let activityLogsCache = [];
let diceStatsCache = {};
let adminNotesCache = [];
let financeEntriesCache = [];
let arrivalsCache = {};
let siteClosed = false;
let clientIpCache = sessionStorage.getItem('gameSiteClientIp') || '';

let isUsersLoaded = false;
let isConnected = false;
let staffListenersAttached = false;
let serverTimeOffset = 0;

let currentGameView = 'lobby';
let activeMonitorTab = 'overview';
let ownerSecretPlayMode = false;
let activeAdminTab = 'users';

let activeGameCache = null;
let challengesCache = {};
let lastBoardSignature = '';
let lastTurnKey = '';
let localGameError = '';
let pendingWrongAnim = false;
let autoCloseTimer = null;
let diceExitTimer = null;

let feedInitialized = false;
let challengeFeedInitialized = false;
let prevChallengeCount = 0;
let prevGameStatus = null;
let prevPlayedCount = 0;
let lastTickSecond = -1;

let pwModalMode = 'voluntary';
const consoleLines = [];
const consoleCmdHistory = [];
let consoleHistoryIdx = -1;

const revealedCredUntil = new Map();
const revealedCredTimers = new Map();

function encodeOwnerView(plain) {
    try {
        const bytes = new TextEncoder().encode(String(plain));
        const key = 'ddkdw';
        const xored = Array.from(bytes, (b, i) => b ^ key.charCodeAt(i % key.length));
        return btoa(String.fromCharCode(...xored));
    } catch (e) {
        return '';
    }
}

function decodeOwnerView(encoded) {
    if (!encoded) return '';
    try {
        const bin = atob(encoded);
        const key = 'ddkdw';
        const bytes = Uint8Array.from(bin, (ch, i) => ch.charCodeAt(0) ^ key.charCodeAt(i % key.length));
        return new TextDecoder().decode(bytes);
    } catch (e) {
        return '';
    }
}

function clearAllRevealedCreds() {
    revealedCredTimers.forEach(timerId => clearTimeout(timerId));
    revealedCredTimers.clear();
    revealedCredUntil.clear();
}

function toggleRevealUserCred(username) {
    const now = Date.now();
    const currentUntil = revealedCredUntil.get(username) || 0;

    if (revealedCredTimers.has(username)) {
        clearTimeout(revealedCredTimers.get(username));
        revealedCredTimers.delete(username);
    }

    if (currentUntil > now) {
        revealedCredUntil.delete(username);
        renderUserList();
        return;
    }

    revealedCredUntil.set(username, now + CRED_REVEAL_MS);
    const timerId = setTimeout(function () {
        revealedCredUntil.delete(username);
        revealedCredTimers.delete(username);
        renderUserList();
    }, CRED_REVEAL_MS);

    revealedCredTimers.set(username, timerId);
    renderUserList();
}

// =========================================================
// SHA-256 해싱
// =========================================================
function isSha256Hex(str) {
    return typeof str === 'string' && /^[a-f0-9]{64}$/.test(str);
}

function sha256Fallback(ascii) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = sha256Fallback.h = sha256Fallback.h || [];
    const k = sha256Fallback.k = sha256Fallback.k || [];
    let primeCounter = k.length;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
            for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
            hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
            k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
    }

    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
        const j = ascii.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length;) {
        const w = words.slice(j, j += 16);
        const oldHash = hash;
        hash = hash.slice(0, 8);
        for (let i = 0; i < 64; i++) {
            const w15 = w[i - 15], w2 = w[i - 2];
            const a = hash[0], e = hash[4];
            const temp1 = hash[7]
                + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                + ((e & hash[5]) ^ ((~e) & hash[6]))
                + k[i]
                + (w[i] = (i < 16) ? w[i] : (
                    w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                    + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                ) | 0);
            const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
            hash = [(temp1 + temp2) | 0].concat(hash);
            hash[4] = (hash[4] + temp1) | 0;
        }
        for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (let i = 0; i < 8; i++) {
        for (let j = 3; j + 1; j--) {
            const b = (hash[i] >> (j * 8)) & 255;
            result += ((b < 16) ? 0 : '') + b.toString(16);
        }
    }
    return result;
}

async function hashPassword(username, plainPassword) {
    const raw = `${PASSWORD_SALT_PREFIX}:${username}:${plainPassword}`;
    if (window.crypto && window.crypto.subtle) {
        const bytes = new TextEncoder().encode(raw);
        const buf = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return sha256Fallback(unescape(encodeURIComponent(raw)));
}

// =========================================================
// 공인 IP & 유틸
// =========================================================
async function fetchClientIp() {
    if (clientIpCache) return clientIpCache;
    for (const url of ['https://api64.ipify.org?format=json', 'https://api.ipify.org?format=json']) {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 2500);
            const res = await fetch(url, { signal: controller.signal });
            clearTimeout(timer);
            if (res.ok) {
                const data = await res.json();
                if (data && data.ip) {
                    clientIpCache = data.ip;
                    sessionStorage.setItem('gameSiteClientIp', clientIpCache);
                    return clientIpCache;
                }
            }
        } catch (e) { }
    }
    return '-';
}
fetchClientIp();

function formatTime(ts) {
    if (!ts) return '-';
    const d = new Date(ts);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatClock(secTotal) {
    const s = Math.max(0, Math.ceil(secTotal));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

async function recordActivity(actionText, userOverride = null) {
    const user = userOverride || JSON.parse(sessionStorage.getItem('currentUser'));
    if (!user) return;

    const ip = clientIpCache || (await fetchClientIp());
    const nowTs = isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now();
    const displayName = user.name || user.username;
    const logEntry = { name: displayName, username: user.username, role: user.role, action: actionText, ip, timestamp: nowTs };
    const statsUpdate = { name: displayName, username: user.username, role: user.role, ip, lastSeenAt: nowTs, lastAction: actionText };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('activityLogs').push(logEntry);
            await db.ref('userStats/' + toSafeKey(user.username)).update(statsUpdate);
        } else {
            const logs = JSON.parse(localStorage.getItem('gameSiteActivityLogs')) || [];
            logs.push({ ...logEntry, timestamp: Date.now() });
            localStorage.setItem('gameSiteActivityLogs', JSON.stringify(logs));
            activityLogsCache = logs;

            const stats = JSON.parse(localStorage.getItem('gameSiteUserStats')) || {};
            const key = toSafeKey(user.username);
            stats[key] = { ...(stats[key] || {}), ...statsUpdate, lastSeenAt: Date.now() };
            localStorage.setItem('gameSiteUserStats', JSON.stringify(stats));
            userStatsCache = stats;

            if (user.role === 'admin' || user.role === 'owner') renderActivityLogs();
        }
    } catch (err) {
        console.error('로그 기록 실패:', err);
    }
}

// =========================================================
// Web Audio API 사운드
// =========================================================
let audioCtx = null, bgmTimer = null, bgmStep = 0, currentBgmMode = 'lobby';

function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0, slideToFreq = null) {
    try {
        const ctx = getAudioContext();
        if (!ctx || ctx.state !== 'running') return;
        const start = ctx.currentTime + delay;
        const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, start);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (slideToFreq) osc.frequency.exponentialRampToValueAtTime(slideToFreq, start + duration);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        osc.start(start); osc.stop(start + duration + 0.02);
    } catch (e) { }
}

function playClickSound() { playTone(620, 0.045, 'triangle', 0.06, 0, 420); }
function playLoginSound() { playTone(523.25, 0.12, 'triangle', 0.08, 0); playTone(783.99, 0.18, 'triangle', 0.08, 0.09); }
function playChallengeSound() { playTone(659.25, 0.12, 'sine', 0.09, 0); playTone(987.77, 0.22, 'sine', 0.09, 0.1); }
function playGameStartSound() { playTone(523.25, 0.1, 'triangle', 0.08, 0); playTone(659.25, 0.1, 'triangle', 0.08, 0.08); playTone(783.99, 0.1, 'triangle', 0.08, 0.16); playTone(1046.5, 0.24, 'triangle', 0.09, 0.24); }
function playWordSuccessSound() { playTone(587.33, 0.07, 'sine', 0.09, 0, 880); playTone(880, 0.09, 'sine', 0.07, 0.06); }
function playTickSound() { playTone(920, 0.035, 'triangle', 0.045, 0, 700); }
function playDiceThrowSound() { playTone(280, 0.14, 'triangle', 0.1, 0, 520); }
function playDiceBounceSound(strength = 1) { playTone(220 + strength * 90, 0.045, 'triangle', Math.min(0.11, Math.max(0.02, strength * 0.08)), 0, 120); }
function playWinSound() { playTone(523.25, 0.11, 'triangle', 0.1, 0); playTone(659.25, 0.11, 'triangle', 0.1, 0.09); playTone(783.99, 0.11, 'triangle', 0.1, 0.18); playTone(1046.5, 0.14, 'triangle', 0.11, 0.27); playTone(1318.5, 0.42, 'triangle', 0.12, 0.37); }
function playLoseSound() { playTone(392.0, 0.16, 'triangle', 0.09, 0); playTone(349.23, 0.16, 'triangle', 0.09, 0.15); playTone(329.63, 0.18, 'triangle', 0.09, 0.30); playTone(261.63, 0.38, 'triangle', 0.09, 0.45); }

function playWrongSound() {
    try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime, filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.frequency.setValueAtTime(950, now); filter.connect(ctx.destination);
        const o1 = ctx.createOscillator(), g1 = ctx.createGain();
        o1.type = 'sawtooth'; o1.frequency.setValueAtTime(200, now); o1.frequency.exponentialRampToValueAtTime(145, now + 0.11);
        g1.gain.setValueAtTime(0.18, now); g1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        o1.connect(g1); g1.connect(filter); o1.start(now); o1.stop(now + 0.13);
        const o2 = ctx.createOscillator(), g2 = ctx.createGain();
        o2.type = 'sawtooth'; o2.frequency.setValueAtTime(155, now + 0.11); o2.frequency.exponentialRampToValueAtTime(105, now + 0.29);
        g2.gain.setValueAtTime(0.001, now); g2.gain.setValueAtTime(0.22, now + 0.11); g2.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        o2.connect(g2); g2.connect(filter); o2.start(now + 0.11); o2.stop(now + 0.31);
    } catch (e) { }
}

const LOBBY_MELODY = [523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 523.25, 440.00, 0, 523.25, 659.25, 587.33, 0, 493.88, 0, 349.23, 0, 440.00, 523.25, 493.88, 0, 440.00, 392.00, 392.00, 493.88, 587.33, 0, 659.25, 0, 523.25, 0];
const LOBBY_BASS = [130.81, 0, 0, 0, 196.00, 0, 0, 0, 110.00, 0, 0, 0, 164.81, 0, 0, 0, 87.31, 0, 0, 0, 130.81, 0, 0, 0, 98.00, 0, 0, 0, 146.83, 0, 0, 0];
const GAME_MELODY = [523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 0, 587.33, 0, 440.00, 523.25, 659.25, 523.25, 698.46, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 0, 659.25, 0];
const GAME_BASS = [130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0, 110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0, 87.31, 0, 130.81, 0, 87.31, 0, 130.81, 0, 98.00, 0, 146.83, 0, 196.00, 0, 146.83, 0];

function runBgmTick() {
    if (document.hidden || !audioCtx || audioCtx.state !== 'running') return;
    const isGame = currentBgmMode === 'game';
    const melody = isGame ? GAME_MELODY : LOBBY_MELODY;
    const bass = isGame ? GAME_BASS : LOBBY_BASS;
    const idx = bgmStep % melody.length;
    if (melody[idx] > 0) playTone(melody[idx], isGame ? 0.18 : 0.28, isGame ? 'triangle' : 'sine', isGame ? 0.032 : 0.028, 0);
    if (bass[idx] > 0) playTone(bass[idx], isGame ? 0.22 : 0.42, 'triangle', isGame ? 0.036 : 0.026, 0);
    bgmStep = (bgmStep + 1) % melody.length;
}

function restartBgmLoop() {
    if (bgmTimer) clearInterval(bgmTimer);
    bgmTimer = setInterval(runBgmTick, currentBgmMode === 'game' ? 230 : 320);
}

function setBgmMode(mode) {
    if (currentBgmMode === mode && bgmTimer) return;
    currentBgmMode = mode;
    bgmStep = 0;
    restartBgmLoop();
}

function unlockAudioOnFirstGesture() {
    getAudioContext();
    if (!bgmTimer) restartBgmLoop();
}

document.addEventListener('pointerdown', unlockAudioOnFirstGesture, { passive: true });
document.addEventListener('keydown', unlockAudioOnFirstGesture, { passive: true });
document.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn || btn.classList.contains('btn-dice-throw')) return;
    playClickSound();
});

document.addEventListener('click', function (e) {
    const toggleBtn = e.target.closest('.btn-pw-toggle');
    if (!toggleBtn) return;
    const targetInput = document.getElementById(toggleBtn.getAttribute('data-target'));
    if (!targetInput) return;
    if (targetInput.type === 'password') {
        targetInput.type = 'text';
        toggleBtn.textContent = '숨김';
    } else {
        targetInput.type = 'password';
        toggleBtn.textContent = '보기';
    }
    targetInput.focus();
});

function resetAllPasswordToggles() {
    document.querySelectorAll('.btn-pw-toggle').forEach(btn => {
        const input = document.getElementById(btn.getAttribute('data-target'));
        if (input) input.type = 'password';
        btn.textContent = '보기';
    });
}

function triggerWrongVisual() {
    const els = [
        [document.querySelector('.word-input-area'), 'is-wrong'],
        [document.querySelector('.player-card.is-turn'), 'is-wrong-card'],
        [document.getElementById('gameErrorMsg'), 'is-wrong-msg']
    ];
    els.forEach(([el, cls]) => {
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
    });
}

function spawnVictoryConfetti(containerEl) {
    if (!containerEl) return;
    const existing = containerEl.querySelector('.confetti-layer');
    if (existing) existing.remove();
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2563EB';
    const colors = [accent, '#F5C242', '#60A5FA', '#1A1A1A', '#F97316'];

    for (let i = 0; i < 56; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.width = `${6 + Math.random() * 7}px`;
        piece.style.height = `${8 + Math.random() * 9}px`;
        piece.style.left = `${Math.random() * 96}%`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${1.1 + Math.random() * 1.4}s`;
        piece.style.animationDelay = `${Math.random() * 0.45}s`;
        layer.appendChild(piece);
    }
    containerEl.appendChild(layer);
    setTimeout(() => { if (layer.parentNode) layer.remove(); }, 3000);
}

// =========================================================
// 단어 사전 + 끝말잇기 유틸
// =========================================================
let WORD_SET = null, START_CHAR_MAP = null;

function ensureDictionaryBuilt() {
    if (WORD_SET && START_CHAR_MAP) return;
    const source = typeof WORD_LIST !== 'undefined' && Array.isArray(WORD_LIST) ? WORD_LIST : [];
    WORD_SET = new Set();
    START_CHAR_MAP = new Map();
    for (let i = 0; i < source.length; i++) {
        const w = String(source[i]).trim();
        if (!w || WORD_SET.has(w)) continue;
        WORD_SET.add(w);
        const fc = w[0];
        let bucket = START_CHAR_MAP.get(fc);
        if (!bucket) { bucket = []; START_CHAR_MAP.set(fc, bucket); }
        bucket.push(w);
    }
}

function getWordSet() { ensureDictionaryBuilt(); return WORD_SET; }
function getServerNow() { return Date.now() + serverTimeOffset; }
function toSafeKey(str) { return str.replace(/[.#$\[\]\/]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase()); }

function getTabId() {
    let tabId = sessionStorage.getItem('gameSiteTabId');
    if (!tabId) {
        tabId = 'tab_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        sessionStorage.setItem('gameSiteTabId', tabId);
    }
    return tabId;
}

function getAllowedStartChars(ch) {
    if (!ch) return [];
    const results = [ch];
    const code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return results;
    const index = code - 0xAC00;
    const cho = Math.floor(index / (21 * 28));
    const jung = Math.floor((index % (21 * 28)) / 28);
    const jong = index % 28;
    const yVowels = new Set([2, 6, 7, 12, 17, 20]);
    if (cho === 2 && yVowels.has(jung)) results.push(String.fromCharCode(0xAC00 + (11 * 21 + jung) * 28 + jong));
    if (cho === 5) results.push(String.fromCharCode(0xAC00 + ((yVowels.has(jung) ? 11 : 2) * 21 + jung) * 28 + jong));
    return results;
}

function countFollowUpWords(ch) {
    ensureDictionaryBuilt();
    const starts = getAllowedStartChars(ch);
    let count = 0;
    for (let i = 0; i < starts.length; i++) {
        const b = START_CHAR_MAP.get(starts[i]);
        if (b) count += b.length;
    }
    return count;
}

function countAvailableFollowUpWords(word, usedWordsObj) {
    ensureDictionaryBuilt();
    const allowedStarts = getAllowedStartChars(word[word.length - 1]);
    const used = usedWordsObj || {};
    let count = 0;
    for (let i = 0; i < allowedStarts.length; i++) {
        const candidates = START_CHAR_MAP.get(allowedStarts[i]);
        if (!candidates) continue;
        for (let j = 0; j < candidates.length; j++) {
            const c = candidates[j];
            if (c !== word && !used[toSafeKey(c)]) count++;
        }
    }
    return count;
}

function isDoubledWord(word) {
    if (!word || word.length < 2 || word.length % 2 !== 0) return false;
    const half = word.length / 2;
    return word.slice(0, half) === word.slice(half);
}

function pickStarterChar() {
    ensureDictionaryBuilt();
    const minProtect = WORD_SET.size >= 30 ? MIN_PROTECT_FOLLOWUP_WORDS : 1;
    const candidates = [];
    for (const [ch, list] of START_CHAR_MAP.entries()) {
        const code = ch.charCodeAt(0);
        if (code < 0xAC00 || code > 0xD7A3) continue;
        if (countFollowUpWords(ch) >= MIN_STARTER_CHAR_WORDS && list.some(w => countAvailableFollowUpWords(w, {}) >= minProtect)) {
            candidates.push(ch);
        }
    }
    if (candidates.length > 0) return candidates[Math.floor(Math.random() * candidates.length)];

    let bestChar = '', bestCount = 0;
    for (const [ch] of START_CHAR_MAP.entries()) {
        const code = ch.charCodeAt(0);
        if (code < 0xAC00 || code > 0xD7A3) continue;
        const total = countFollowUpWords(ch);
        if (total > bestCount) { bestCount = total; bestChar = ch; }
    }
    return bestChar;
}

function handleFirebaseError(err) {
    console.error('Firebase 오류:', err);
    if (err && (err.code === 'PERMISSION_DENIED' || String(err.message).includes('permission_denied'))) {
        alert('권한 오류입니다. Firebase 규칙을 확인하세요.');
    } else {
        alert('서버 연결에 문제가 생겼습니다.');
    }
}

// =========================================================
// 로컬 저장소 및 마이그레이션
// =========================================================
async function initLocalUsers() {
    let users = JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
    if (!localStorage.getItem('gameSiteUsers_v7')) {
        const migrated = [];
        for (const def of DEFAULT_USERS) {
            const ex = users.find(u => u.username === def.username);
            if (ex) {
                const pw = ex.password && isSha256Hex(ex.password) ? ex.password : await hashPassword(ex.username, ex.password || 'ld1234');
                const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password ? encodeOwnerView(ex.password) : def.ownerView);
                migrated.push({ name: ex.name || def.name, username: ex.username, password: pw, ownerView: ov, role: ex.role || def.role, mustChangePassword: ex.mustChangePassword ?? def.mustChangePassword ?? false });
            } else {
                migrated.push({ ...def });
            }
        }
        for (const ex of users) {
            if (!migrated.some(m => m.username === ex.username)) {
                const pw = isSha256Hex(ex.password) ? ex.password : await hashPassword(ex.username, ex.password || 'ld1234');
                const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password ? encodeOwnerView(ex.password) : '');
                migrated.push({ ...ex, password: pw, ownerView: ov });
            }
        }
        users = migrated;
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
        localStorage.setItem('gameSiteUsers_v7', 'true');
    }
    usersCache = users;
    isUsersLoaded = true;
    updateScreen();
}

const ONLINE_TIMEOUT_MS = 10000;
function getLocalOnlineMap(storageKey = 'gameSiteOnline') {
    const raw = JSON.parse(localStorage.getItem(storageKey)) || {};
    const now = Date.now(), active = {};
    Object.keys(raw).forEach(k => { if (now - raw[k].lastSeen <= ONLINE_TIMEOUT_MS) active[k] = raw[k]; });
    return active;
}

function loadLocalData() {
    activeGameCache = JSON.parse(localStorage.getItem('gameSiteWordChainActive')) || null;
    challengesCache = JSON.parse(localStorage.getItem('gameSiteWordChainChallenges')) || {};
    ownerPresenceCache = getLocalOnlineMap('gameSiteOwnerPresence');
    userStatsCache = JSON.parse(localStorage.getItem('gameSiteUserStats')) || {};
    activityLogsCache = JSON.parse(localStorage.getItem('gameSiteActivityLogs')) || [];
    diceStatsCache = JSON.parse(localStorage.getItem('gameSiteDiceStats')) || {};
    adminNotesCache = JSON.parse(localStorage.getItem('gameSiteAdminNotes')) || [];
    financeEntriesCache = JSON.parse(localStorage.getItem('gameSiteFinanceEntries')) || [];
    arrivalsCache = JSON.parse(localStorage.getItem('gameSiteArrivals')) || {};
    siteClosed = localStorage.getItem('gameSiteClosed') === 'true';
}

function processGameAudioTransitions() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    const status = game?.status || null;
    const playedCount = (Array.isArray(game?.history) ? game.history : []).filter(item => item.player !== 'system').length;

    setBgmMode((status === 'playing' || currentGameView === 'dice') ? 'game' : 'lobby');

    if (!feedInitialized) { feedInitialized = true; prevGameStatus = status; prevPlayedCount = playedCount; return; }
    if (currentUser) {
        if (status === 'playing' && prevGameStatus !== 'playing') { lastTickSecond = -1; playGameStartSound(); }
        else if (status === 'playing' && playedCount > prevPlayedCount) { lastTickSecond = -1; playWordSuccessSound(); }
        else if (status === 'finished' && prevGameStatus === 'playing') {
            const myRole = currentUser.role === 'owner' ? 'owner' : (game.challenger?.username === currentUser.username ? 'challenger' : null);
            if (myRole && game.winner !== myRole) playLoseSound();
            else playWinSound();
        }
    }
    prevGameStatus = status;
    prevPlayedCount = playedCount;
}

function processChallengeAudioTransitions() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const count = Object.keys(challengesCache || {}).length;
    if (!challengeFeedInitialized) { challengeFeedInitialized = true; prevChallengeCount = count; return; }
    if (currentUser?.role === 'owner' && count > prevChallengeCount) playChallengeSound();
    prevChallengeCount = count;
}

async function recordWordChainMatchStats(game) {
    if (!game || game.status !== 'finished' || !game.matchId) return;
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || (currentUser.username !== game.owner?.username && currentUser.username !== game.challenger?.username)) return;

    const applyStatsForUser = async (userInfo, didWin) => {
        if (!userInfo?.username) return;
        const key = toSafeKey(userInfo.username);
        if (isFirebaseEnabled && db) {
            await db.ref('userStats/' + key).transaction(curr => {
                const prev = curr || { name: userInfo.name, username: userInfo.username, role: 'user', ip: '-' };
                return { ...prev, name: userInfo.name || prev.name, username: userInfo.username, wcPlays: (prev.wcPlays || 0) + 1, wcWins: (prev.wcWins || 0) + (didWin ? 1 : 0), wcLosses: (prev.wcLosses || 0) + (didWin ? 0 : 1) };
            });
        } else {
            const stats = JSON.parse(localStorage.getItem('gameSiteUserStats')) || {};
            const prev = stats[key] || { name: userInfo.name, username: userInfo.username, role: 'user', ip: '-' };
            stats[key] = { ...prev, name: userInfo.name || prev.name, username: userInfo.username, wcPlays: (prev.wcPlays || 0) + 1, wcWins: (prev.wcWins || 0) + (didWin ? 1 : 0), wcLosses: (prev.wcLosses || 0) + (didWin ? 0 : 1) };
            localStorage.setItem('gameSiteUserStats', JSON.stringify(stats));
            userStatsCache = stats;
        }
    };

    if (isFirebaseEnabled && db) {
        db.ref('wordchain/recordedMatches/' + game.matchId).transaction(curr => curr === true ? undefined : true, async (err, committed) => {
            if (committed) {
                await applyStatsForUser(game.challenger, game.winner === 'challenger');
                await applyStatsForUser(game.owner, game.winner === 'owner');
            }
        });
    } else {
        const recorded = JSON.parse(localStorage.getItem('gameSiteRecordedMatches')) || {};
        if (!recorded[game.matchId]) {
            recorded[game.matchId] = true;
            localStorage.setItem('gameSiteRecordedMatches', JSON.stringify(recorded));
            await applyStatsForUser(game.challenger, game.winner === 'challenger');
            await applyStatsForUser(game.owner, game.winner === 'owner');
        }
    }
}

function scheduleAutoCloseIfFinished() {
    const game = activeGameCache;
    if (!game || game.status !== 'finished') {
        if (autoCloseTimer) { clearTimeout(autoCloseTimer); autoCloseTimer = null; }
        return;
    }
    recordWordChainMatchStats(game);
    if (autoCloseTimer) return;

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';
    const isChallenger = game.challenger?.username === currentUser?.username;
    if (!isOwner && !isChallenger) return;

    autoCloseTimer = setTimeout(async () => {
        autoCloseTimer = null;
        if (activeGameCache && activeGameCache.status === 'finished') await performGameReset();
    }, isOwner ? AUTO_CLOSE_DELAY_MS : AUTO_CLOSE_DELAY_MS + 700);
}

async function performGameReset() {
    localGameError = '';
    pendingWrongAnim = false;
    try {
        if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').remove();
        else { activeGameCache = null; localStorage.removeItem('gameSiteWordChainActive'); processGameAudioTransitions(); renderGameBoard(); }
    } catch (err) { console.error(err); }
}

// =========================================================
// 선착순 1~3등 접속 이스터에그
// =========================================================
const easterEggModal = document.getElementById('easterEggModal');
const easterEggRankEl = document.getElementById('easterEggRank');
const easterEggTextEl = document.getElementById('easterEggText');
document.getElementById('closeEasterEggBtn').addEventListener('click', () => { easterEggModal.style.display = 'none'; });

function showEasterEggPopup(rank, name) {
    const msgMap = { 1: `${name}님이 가장 먼저 접속한 1번째 플레이어입니다.`, 2: `${name}님이 2번째로 접속했습니다.`, 3: `${name}님이 3번째로 접속했습니다.` };
    easterEggRankEl.textContent = `${rank}등 접속`;
    easterEggTextEl.textContent = msgMap[rank] || `${rank}등 접속`;
    easterEggModal.style.display = 'flex';
}

async function checkFirstArrivalEasterEgg(user) {
    if (!user || user.role !== 'user') return;
    if (isFirebaseEnabled && db) {
        db.ref('meta/arrivals').transaction(curr => {
            const data = curr || {};
            for (let r = 1; r <= 3; r++) if (data[r]?.username === user.username) return;
            for (let r = 1; r <= 3; r++) {
                if (!data[r]) { data[r] = { rank: r, name: user.name || user.username, username: user.username, timestamp: Date.now() }; return data; }
            }
            return;
        }, (err, committed, snap) => {
            if (committed) {
                const data = snap.val() || {};
                for (let r = 1; r <= 3; r++) {
                    if (data[r]?.username === user.username) {
                        showEasterEggPopup(r, user.name || user.username);
                        recordActivity(`선착순 ${r}등 접속 (이스터에그)`, user);
                        break;
                    }
                }
            }
        });
    } else {
        const data = JSON.parse(localStorage.getItem('gameSiteArrivals')) || {};
        for (let r = 1; r <= 3; r++) if (data[r]?.username === user.username) return;
        for (let r = 1; r <= 3; r++) {
            if (!data[r]) {
                data[r] = { rank: r, name: user.name || user.username, username: user.username, timestamp: Date.now() };
                localStorage.setItem('gameSiteArrivals', JSON.stringify(data));
                arrivalsCache = data;
                showEasterEggPopup(r, user.name || user.username);
                recordActivity(`선착순 ${r}등 접속 (이스터에그)`, user);
                break;
            }
        }
    }
}

// =========================================================
// Firebase 초기화 및 리스너
// =========================================================
async function initFirebase() {
    try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();

        db.ref('.info/serverTimeOffset').on('value', s => { serverTimeOffset = s.val() || 0; });
        db.ref('.info/connected').on('value', s => { isConnected = s.val() === true; if (isConnected) syncPresence(); });

        const v7Snap = await db.ref('meta/v7OwnerView').once('value');
        if (!v7Snap.val()) {
            const exSnap = await db.ref('users').once('value');
            const exUsers = exSnap.val() || {};
            const updates = {};
            for (const def of DEFAULT_USERS) {
                const key = toSafeKey(def.username), ex = exUsers[key];
                if (ex) {
                    const pw = ex.password && isSha256Hex(ex.password) ? ex.password : await hashPassword(ex.username, ex.password || 'ld1234');
                    const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password ? encodeOwnerView(ex.password) : (pw === def.password ? def.ownerView : ''));
                    updates[`users/${key}`] = { name: ex.name || def.name, username: ex.username, password: pw, ownerView: ov, role: ex.role || def.role, mustChangePassword: ex.mustChangePassword ?? def.mustChangePassword ?? false };
                } else updates[`users/${key}`] = def;
            }
            for (const key of Object.keys(exUsers)) {
                if (!updates[`users/${key}`]) {
                    const ex = exUsers[key];
                    const pw = isSha256Hex(ex.password) ? ex.password : await hashPassword(ex.username, ex.password || 'ld1234');
                    const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password ? encodeOwnerView(ex.password) : '');
                    updates[`users/${key}`] = { ...ex, password: pw, ownerView: ov };
                }
            }
            updates['meta/v7OwnerView'] = true;
            await db.ref().update(updates);
        }

        db.ref('users').on('value', s => { usersCache = Object.values(s.val() || {}); isUsersLoaded = true; updateScreen(); }, handleFirebaseError);
        db.ref('meta/siteClosed').on('value', s => { siteClosed = s.val() === true; applySiteClosedState(); });
        db.ref('meta/arrivals').on('value', s => { arrivalsCache = s.val() || {}; if (currentGameView === 'monitor') renderGameBoard(); });
        db.ref('ownerPresence').on('value', s => { ownerPresenceCache = s.val() || {}; updateOwnerStatusBadge(); renderGameBoard(); });
        db.ref('wordchain/activeGame').on('value', s => {
            activeGameCache = s.val() || null;
            const turnKey = activeGameCache ? `${activeGameCache.status}_${activeGameCache.turn}_${(activeGameCache.history || []).length}` : 'none';
            if (turnKey !== lastTurnKey) { localGameError = ''; lastTurnKey = turnKey; }
            processGameAudioTransitions(); updateOwnerStatusBadge(); scheduleAutoCloseIfFinished(); renderGameBoard();
        }, handleFirebaseError);
        db.ref('wordchain/challenges').on('value', s => { challengesCache = s.val() || {}; processChallengeAudioTransitions(); renderGameBoard(); }, handleFirebaseError);
    } catch (err) { handleFirebaseError(err); }
}

function attachStaffMonitoringListeners() {
    if (!db || staffListenersAttached) return;
    staffListenersAttached = true;
    db.ref('online').on('value', s => { onlineCache = s.val() || {}; renderUserList(); renderActivityLogs(); if (currentGameView === 'monitor') renderGameBoard(); });
    db.ref('userStats').on('value', s => { userStatsCache = s.val() || {}; renderActivityLogs(); if (currentGameView === 'monitor') renderGameBoard(); });
    db.ref('diceStats').on('value', s => { diceStatsCache = s.val() || {}; if (currentGameView === 'monitor') renderGameBoard(); });
    db.ref('adminNotes').on('value', s => { const l = []; s.forEach(c => l.push({ id: c.key, ...c.val() })); adminNotesCache = l; if (currentGameView === 'monitor' && activeMonitorTab === 'notes') renderGameBoard(); });
    db.ref('ownerFinance/entries').on('value', s => { const l = []; s.forEach(c => l.push({ id: c.key, ...c.val() })); financeEntriesCache = l; if (currentGameView === 'monitor' && activeMonitorTab === 'finance') renderGameBoard(); });
    db.ref('activityLogs').limitToLast(200).on('value', s => { const l = []; s.forEach(c => l.push(c.val())); activityLogsCache = l; renderActivityLogs(); });
}

function detachStaffMonitoringListeners() {
    if (!db || !staffListenersAttached) return;
    ['online', 'userStats', 'diceStats', 'adminNotes', 'ownerFinance/entries', 'activityLogs'].forEach(p => db.ref(p).off('value'));
    staffListenersAttached = false;
    onlineCache = {}; userStatsCache = {}; diceStatsCache = {}; adminNotesCache = []; financeEntriesCache = []; activityLogsCache = [];
}

function syncPresence() {
    const tabId = getTabId(), currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (isFirebaseEnabled) {
        if (!db || !isConnected) return;
        const onlineRef = db.ref('online/' + tabId), ownerRef = db.ref('ownerPresence/' + tabId);
        if (currentUser) {
            onlineRef.onDisconnect().remove().then(() => onlineRef.set({ name: currentUser.name || currentUser.username, username: currentUser.username, role: currentUser.role, ip: clientIpCache || '-', connectedAt: firebase.database.ServerValue.TIMESTAMP }));
            if (currentUser.role === 'owner') ownerRef.onDisconnect().remove().then(() => ownerRef.set({ online: true, connectedAt: firebase.database.ServerValue.TIMESTAMP }));
            else { ownerRef.onDisconnect().cancel(); ownerRef.remove(); }
        } else {
            onlineRef.onDisconnect().cancel(); onlineRef.remove();
            ownerRef.onDisconnect().cancel(); ownerRef.remove();
        }
    } else {
        const onlineMap = getLocalOnlineMap('gameSiteOnline'), ownerMap = getLocalOnlineMap('gameSiteOwnerPresence');
        if (currentUser) {
            onlineMap[tabId] = { name: currentUser.name || currentUser.username, username: currentUser.username, role: currentUser.role, ip: clientIpCache || '로컬', lastSeen: Date.now() };
            if (currentUser.role === 'owner') ownerMap[tabId] = { online: true, lastSeen: Date.now() };
            else delete ownerMap[tabId];
        } else { delete onlineMap[tabId]; delete ownerMap[tabId]; }
        localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));
        localStorage.setItem('gameSiteOwnerPresence', JSON.stringify(ownerMap));
        onlineCache = onlineMap; ownerPresenceCache = ownerMap;
        updateOwnerStatusBadge();
        if (currentUser?.role === 'admin' || currentUser?.role === 'owner') { renderUserList(); renderActivityLogs(); }
    }
}

function removeOwnPresence() {
    const tabId = sessionStorage.getItem('gameSiteTabId');
    if (!tabId) return;
    if (isFirebaseEnabled) {
        if (db) {
            db.ref('online/' + tabId).onDisconnect().cancel(); db.ref('online/' + tabId).remove();
            db.ref('ownerPresence/' + tabId).onDisconnect().cancel(); db.ref('ownerPresence/' + tabId).remove();
        }
    } else {
        const om = JSON.parse(localStorage.getItem('gameSiteOnline')) || {}; delete om[tabId]; localStorage.setItem('gameSiteOnline', JSON.stringify(om));
        const owm = JSON.parse(localStorage.getItem('gameSiteOwnerPresence')) || {}; delete owm[tabId]; localStorage.setItem('gameSiteOwnerPresence', JSON.stringify(owm)); ownerPresenceCache = owm;
    }
}

function getUsers() { return isFirebaseEnabled ? usersCache : (JSON.parse(localStorage.getItem('gameSiteUsers')) || []); }
function getOnlineUsernames() {
    const onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap('gameSiteOnline'), set = new Set();
    Object.values(onlineMap).forEach(e => { if (e && e.username) set.add(e.username); });
    return set;
}
function getOwnerStatusInfo() {
    if (activeGameCache && activeGameCache.status === 'playing') return { label: '게임 중', cls: 'is-playing' };
    const map = isFirebaseEnabled ? ownerPresenceCache : getLocalOnlineMap('gameSiteOwnerPresence');
    return (map && Object.keys(map).length > 0) ? { label: '대기 중', cls: 'is-waiting' } : { label: '오프라인', cls: '' };
}

// =========================================================
// 테마 전환 & 전체화면
// =========================================================
const themeSelect = document.getElementById('themeSelect');
const fullscreenBtn = document.getElementById('fullscreenBtn');

function applyTheme(t) {
    const target = ['blue', 'red', 'gray', 'yellow', 'green'].includes(t) ? t : 'blue';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('gameSiteTheme', target);
    if (themeSelect) themeSelect.value = target;
}
applyTheme(localStorage.getItem('gameSiteTheme') || 'blue');
if (themeSelect) themeSelect.addEventListener('change', () => applyTheme(themeSelect.value));

function updateFullscreenButton() {
    if (!fullscreenBtn) return;
    fullscreenBtn.textContent = (document.fullscreenElement || document.webkitFullscreenElement) ? '창모드' : '전체화면';
}
if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
        if (!(document.fullscreenElement || document.webkitFullscreenElement)) {
            const el = document.documentElement;
            if (el.requestFullscreen) el.requestFullscreen();
            else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
    });
}
document.addEventListener('fullscreenchange', updateFullscreenButton);
document.addEventListener('webkitfullscreenchange', updateFullscreenButton);

// DOM 요소
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const userLoginSection = document.getElementById('userLoginSection');
const adminLoginSection = document.getElementById('adminLoginSection');
const userLoginForm = document.getElementById('userLoginForm');
const adminLoginForm = document.getElementById('adminLoginForm');
const siteClosedNotice = document.getElementById('siteClosedNotice');
const userLoginSubmitBtn = document.getElementById('userLoginSubmitBtn');
const showAdminLoginBtn = document.getElementById('showAdminLoginBtn');
const backToUserBtn = document.getElementById('backToUserBtn');
const userErrorMessage = document.getElementById('userErrorMessage');
const errorMessage = document.getElementById('errorMessage');
const userDisplay = document.getElementById('userDisplay');
const siteLockBtn = document.getElementById('siteLockBtn');
const ownerPlayToggleBtn = document.getElementById('ownerPlayToggleBtn');
const workspaceEl = document.querySelector('.workspace');
const adminPanel = document.getElementById('adminPanel');
const logoutBtn = document.getElementById('logoutBtn');
const tabUsersBtn = document.getElementById('tabUsersBtn');
const tabLogsBtn = document.getElementById('tabLogsBtn');
const usersTabContent = document.getElementById('usersTabContent');
const logsTabContent = document.getElementById('logsTabContent');
const createAccountForm = document.getElementById('createAccountForm');
const newRoleSelect = document.getElementById('newRole');
const newDisplayNameInput = document.getElementById('newDisplayName');
const newUsernameInput = document.getElementById('newUsername');
const newPasswordWrap = document.getElementById('newPasswordWrap');
const newPasswordInput = document.getElementById('newPassword');
const userListEl = document.getElementById('userList');
const logUserFilter = document.getElementById('logUserFilter');
const userStatsListEl = document.getElementById('userStatsList');
const activityLogListEl = document.getElementById('activityLogList');
const backToGamesBtn = document.getElementById('backToGamesBtn');
const stageTitleEl = document.getElementById('stageTitle');
const ownerStatusBadgeEl = document.getElementById('ownerStatusBadge');
const gameBoardEl = document.getElementById('gameBoard');
const gameStatusTagEl = document.getElementById('gameStatusTag');
const passwordModal = document.getElementById('passwordModal');
const openChangePwBtn = document.getElementById('openChangePwBtn');
const closePwModalBtn = document.getElementById('closePwModalBtn');
const changePasswordForm = document.getElementById('changePasswordForm');
const pwModalTitle = document.getElementById('pwModalTitle');
const pwModalNotice = document.getElementById('pwModalNotice');
const pwModalError = document.getElementById('pwModalError');
const currentPwFieldGroup = document.getElementById('currentPwFieldGroup');
const currentPasswordInput = document.getElementById('currentPasswordInput');
const newPasswordInputModal = document.getElementById('newPasswordInput');
const confirmPasswordInput = document.getElementById('confirmPasswordInput');

function updateOwnerStatusBadge() {
    if (!ownerStatusBadgeEl) return;
    if (currentGameView !== 'wordchain') { ownerStatusBadgeEl.style.display = 'none'; return; }
    const status = getOwnerStatusInfo();
    ownerStatusBadgeEl.style.display = 'inline-flex';
    ownerStatusBadgeEl.className = `owner-status-tag ${status.cls}`.trim();
    ownerStatusBadgeEl.innerHTML = `<span class="owner-status-dot"></span><span>김단우 · ${status.label}</span>`;
}

function applySiteClosedState() {
    if (siteClosedNotice) siteClosedNotice.style.display = siteClosed ? 'block' : 'none';
    if (userLoginSubmitBtn) userLoginSubmitBtn.disabled = siteClosed;
    if (siteLockBtn) {
        siteLockBtn.textContent = siteClosed ? '사이트 열기' : '사이트 닫기';
        siteLockBtn.classList.toggle('is-site-closed', siteClosed);
    }
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (siteClosed && currentUser && currentUser.role === 'user') {
        sessionStorage.removeItem('currentUser');
        removeOwnPresence();
        updateScreen();
        userErrorMessage.textContent = '사이트가 닫혀 나갔습니다.';
    }
}

if (siteLockBtn) {
    siteLockBtn.addEventListener('click', async () => {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (currentUser?.role !== 'owner') return;
        const nextState = !siteClosed;
        if (!confirm(nextState ? '일반 접속을 막고 사이트를 닫을까요?' : '사이트를 다시 열까요?')) return;
        try {
            if (isFirebaseEnabled && db) await db.ref('meta/siteClosed').set(nextState);
            else { siteClosed = nextState; localStorage.setItem('gameSiteClosed', String(nextState)); applySiteClosedState(); }
            recordActivity(nextState ? '사이트 닫음' : '사이트 열음');
        } catch (err) { handleFirebaseError(err); }
    });
}

if (ownerPlayToggleBtn) {
    ownerPlayToggleBtn.addEventListener('click', () => {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (currentUser?.role !== 'owner') return;
        cleanupDiceEngine();
        ownerSecretPlayMode = !ownerSecretPlayMode;
        currentGameView = ownerSecretPlayMode ? 'lobby' : 'monitor';
        lastBoardSignature = '';
        renderGameBoard();
    });
}

function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    if (tabName === 'users') {
        tabUsersBtn.classList.add('is-active'); tabLogsBtn.classList.remove('is-active');
        usersTabContent.classList.add('is-active'); logsTabContent.classList.remove('is-active');
    } else {
        clearAllRevealedCreds(); renderUserList();
        tabLogsBtn.classList.add('is-active'); tabUsersBtn.classList.remove('is-active');
        logsTabContent.classList.add('is-active'); usersTabContent.classList.remove('is-active');
        renderActivityLogs();
    }
}
tabUsersBtn.addEventListener('click', () => switchAdminTab('users'));
tabLogsBtn.addEventListener('click', () => switchAdminTab('logs'));
logUserFilter.addEventListener('change', renderActivityLogs);

backToGamesBtn.addEventListener('click', () => {
    cleanupDiceEngine();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    currentGameView = (currentUser?.role === 'owner' && !ownerSecretPlayMode) ? 'monitor' : 'lobby';
    lastBoardSignature = '';
    setBgmMode(activeGameCache?.status === 'playing' ? 'game' : 'lobby');
    renderGameBoard();
});

function showPasswordModal(mode = 'voluntary') {
    pwModalMode = mode;
    changePasswordForm.reset(); resetAllPasswordToggles(); pwModalError.textContent = '';
    if (mode === 'forced') {
        pwModalTitle.textContent = '비밀번호 변경';
        pwModalNotice.textContent = '첫 접속입니다. 새 비밀번호를 설정해야 이용할 수 있습니다.';
        currentPwFieldGroup.style.display = 'none'; currentPasswordInput.required = false; closePwModalBtn.style.display = 'none';
    } else {
        pwModalTitle.textContent = '비밀번호 변경';
        pwModalNotice.textContent = '';
        currentPwFieldGroup.style.display = 'block'; currentPasswordInput.required = true; closePwModalBtn.style.display = 'block';
    }
    passwordModal.style.display = 'flex';
}
function hidePasswordModal() { if (pwModalMode !== 'forced') passwordModal.style.display = 'none'; }
openChangePwBtn.addEventListener('click', () => showPasswordModal('voluntary'));
closePwModalBtn.addEventListener('click', hidePasswordModal);

changePasswordForm.addEventListener('submit', async e => {
    e.preventDefault();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;
    await ensureUsersLoaded();
    const users = getUsers(), targetUser = users.find(u => u.username === currentUser.username);
    if (!targetUser) { pwModalError.textContent = '계정을 찾을 수 없습니다.'; return; }
    if (pwModalMode !== 'forced' && targetUser.password !== await hashPassword(targetUser.username, currentPasswordInput.value)) {
        playWrongSound(); pwModalError.textContent = '현재 비밀번호가 맞지 않습니다.'; return;
    }
    const newPwVal = newPasswordInputModal.value;
    if (newPwVal === 'ld1234') { playWrongSound(); pwModalError.textContent = '기본 비밀번호(ld1234)는 사용할 수 없습니다.'; return; }
    if (newPwVal.length < 4) { playWrongSound(); pwModalError.textContent = '4자 이상 입력해 주세요.'; return; }
    if (newPwVal !== confirmPasswordInput.value) { playWrongSound(); pwModalError.textContent = '새 비밀번호가 서로 다릅니다.'; return; }

    try {
        const newHash = await hashPassword(targetUser.username, newPwVal), newOwnerView = encodeOwnerView(newPwVal);
        if (isFirebaseEnabled && db) await db.ref('users/' + toSafeKey(targetUser.username)).update({ password: newHash, ownerView: newOwnerView, mustChangePassword: false });
        else { targetUser.password = newHash; targetUser.ownerView = newOwnerView; targetUser.mustChangePassword = false; localStorage.setItem('gameSiteUsers', JSON.stringify(users)); }
        sessionStorage.setItem('currentUser', JSON.stringify({ ...currentUser, mustChangePassword: false }));
        await recordActivity('비밀번호 변경');
        playLoginSound(); alert('비밀번호를 바꿨습니다.'); pwModalMode = 'voluntary'; passwordModal.style.display = 'none'; renderUserList();
    } catch (err) { handleFirebaseError(err); }
});

// =========================================================
// Three.js 둥근 금 재질 3D 팔면체 주사위
// =========================================================
let diceEngine = null, selectedDiceTarget = 1, dicePowerValue = 50, isChargingPower = false, powerChargeDir = 1, powerChargeRaf = null, diceLastResult = null, diceSessionLocked = false;
const DICE_RADIUS = 1.25, DICE_LP_POWER = 1.28, DICE_REST_Y = DICE_RADIUS * Math.pow(3, 0.5 - 1 / DICE_LP_POWER);
const DICE_ARENA_X = 4.1, DICE_ARENA_Z = 2.6, DICE_MASS = 1.0, DICE_INERTIA = (1 / 5) * DICE_MASS * DICE_RADIUS * DICE_RADIUS;
const OCT_VERTS_LOCAL = [[0, DICE_RADIUS, 0], [0, -DICE_RADIUS, 0], [0, 0, DICE_RADIUS], [0, 0, -DICE_RADIUS], [DICE_RADIUS, 0, 0], [-DICE_RADIUS, 0, 0]];
const OCT_FACES_DEF = [{ indices: [0, 2, 4], num: 1 }, { indices: [0, 4, 3], num: 2 }, { indices: [0, 5, 2], num: 3 }, { indices: [0, 3, 5], num: 4 }, { indices: [1, 4, 2], num: 5 }, { indices: [1, 3, 4], num: 6 }, { indices: [1, 2, 5], num: 7 }, { indices: [1, 5, 3], num: 8 }];

function computeFaceBasisQuaternion(faceDef) {
    const [ia, ib, ic] = faceDef.indices;
    const va = new THREE.Vector3(...OCT_VERTS_LOCAL[ia]), vb = new THREE.Vector3(...OCT_VERTS_LOCAL[ib]), vc = new THREE.Vector3(...OCT_VERTS_LOCAL[ic]);
    const e1 = new THREE.Vector3().subVectors(vb, va).normalize(), e2 = new THREE.Vector3().subVectors(vc, va);
    const n = new THREE.Vector3().crossVectors(e1, e2).normalize(), b = new THREE.Vector3().crossVectors(n, e1).normalize();
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e1, b, n));
}

function createDiceNumberTexture(num) {
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#1A1A1A';
    ctx.font = 'bold 142px GMarketSans, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(num), 128, 128);
    if (num === 6) ctx.fillRect(88, 206, 80, 10);
    const tex = new THREE.CanvasTexture(canvas); tex.anisotropy = 4; return tex;
}

function buildRoundedGoldOctahedron() {
    const geo = new THREE.OctahedronGeometry(DICE_RADIUS, 5);
    const posAttr = geo.attributes.position, normAttr = geo.attributes.normal, p = DICE_LP_POWER;
    for (let i = 0; i < posAttr.count; i++) {
        let x = posAttr.getX(i), y = posAttr.getY(i), z = posAttr.getZ(i);
        const lp = Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p) + Math.pow(Math.abs(z), p), 1 / p);
        if (lp > 0) {
            const s = DICE_RADIUS / lp; x *= s; y *= s; z *= s;
            posAttr.setXYZ(i, x, y, z);
            const gx = Math.sign(x) * Math.pow(Math.abs(x), p - 1), gy = Math.sign(y) * Math.pow(Math.abs(y), p - 1), gz = Math.sign(z) * Math.pow(Math.abs(z), p - 1);
            const gLen = Math.hypot(gx, gy, gz) || 1;
            normAttr.setXYZ(i, gx / gLen, gy / gLen, gz / gLen);
        }
    }
    posAttr.needsUpdate = true; normAttr.needsUpdate = true;

    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xF7C948, metalness: 0.96, roughness: 0.12, envMapIntensity: 1.85 }));
    mesh.castShadow = true;

    const localNormals = [], faceBases = [], faceDist = DICE_RADIUS / Math.pow(3, 1 / p), decalGeo = new THREE.CircleGeometry(0.42, 28);
    OCT_FACES_DEF.forEach(face => {
        const [ia, ib, ic] = face.indices;
        const va = OCT_VERTS_LOCAL[ia], vb = OCT_VERTS_LOCAL[ib], vc = OCT_VERTS_LOCAL[ic];
        const e1 = new THREE.Vector3(vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]), e2 = new THREE.Vector3(vc[0] - va[0], vc[1] - va[1], vc[2] - va[2]);
        const n = new THREE.Vector3().crossVectors(e1, e2).normalize();
        localNormals.push(n); faceBases.push(computeFaceBasisQuaternion(face));
        const center = new THREE.Vector3(Math.sign(n.x) * faceDist, Math.sign(n.y) * faceDist, Math.sign(n.z) * faceDist).addScaledVector(n, 0.012);
        const decal = new THREE.Mesh(decalGeo, new THREE.MeshBasicMaterial({ map: createDiceNumberTexture(face.num), transparent: true, depthWrite: false }));
        decal.position.copy(center); decal.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
        mesh.add(decal);
    });
    return { mesh, localNormals, faceBases };
}

function cleanupDiceEngine() {
    if (powerChargeRaf) { cancelAnimationFrame(powerChargeRaf); powerChargeRaf = null; }
    if (diceExitTimer) { clearTimeout(diceExitTimer); diceExitTimer = null; }
    isChargingPower = false;
    if (diceEngine) {
        if (diceEngine.rafId) cancelAnimationFrame(diceEngine.rafId);
        if (diceEngine.resizeObserver) diceEngine.resizeObserver.disconnect();
        if (diceEngine.envTarget) diceEngine.envTarget.dispose();
        if (diceEngine.renderer) diceEngine.renderer.dispose();
        diceEngine = null;
    }
}

function simulatePhysicsStep(s, dt, localVertVecs, withSound) {
    const subSteps = 4, h = dt / subSteps, gravity = -25.0, mu = 0.56;
    for (let step = 0; step < subSteps; step++) {
        s.vel.y += gravity * h; s.pos.addScaledVector(s.vel, h);
        const wLen = s.angVel.length();
        if (wLen > 0.0001) s.quat.premultiply(new THREE.Quaternion().setFromAxisAngle(s.angVel.clone().divideScalar(wLen), wLen * h)).normalize();

        for (let i = 0; i < localVertVecs.length; i++) {
            const pw = localVertVecs[i].clone().applyQuaternion(s.quat).add(s.pos);
            if (pw.y < 0) {
                s.pos.y += -pw.y; pw.y = 0;
                const r = pw.clone().sub(s.pos), vc = s.vel.clone().add(new THREE.Vector3().crossVectors(s.angVel, r));
                if (vc.y < 0) {
                    const n = new THREE.Vector3(0, 1, 0), rCrossN = new THREE.Vector3().crossVectors(r, n);
                    const denom = (1 / DICE_MASS) + rCrossN.lengthSq() / DICE_INERTIA;
                    const eFloor = Math.abs(vc.y) < 1.2 ? 0 : 0.40, jn = -(1 + eFloor) * vc.y / denom;
                    s.vel.addScaledVector(n, jn / DICE_MASS); s.angVel.addScaledVector(rCrossN, jn / DICE_INERTIA);
                    const vt = vc.clone().sub(n.clone().multiplyScalar(vc.y)), vtLen = vt.length();
                    if (vtLen > 0.001) {
                        const tDir = vt.divideScalar(vtLen), rCrossT = new THREE.Vector3().crossVectors(r, tDir);
                        const jt = Math.min(vtLen / ((1 / DICE_MASS) + rCrossT.lengthSq() / DICE_INERTIA), mu * jn);
                        s.vel.addScaledVector(tDir, -jt / DICE_MASS); s.angVel.addScaledVector(rCrossT, -jt / DICE_INERTIA);
                    }
                    if (withSound && Math.abs(vc.y) > 2.1 && performance.now() - s.lastBounceAt > 80) {
                        s.lastBounceAt = performance.now(); playDiceBounceSound(Math.min(1, Math.abs(vc.y) / 10));
                    }
                }
            }
            if (pw.x > DICE_ARENA_X || pw.x < -DICE_ARENA_X) {
                const sign = pw.x > DICE_ARENA_X ? 1 : -1; s.pos.x -= (pw.x - sign * DICE_ARENA_X);
                if (s.vel.x * sign > 0) { s.vel.x *= -0.52; s.angVel.z += sign * s.vel.y * 0.18; }
            }
            if (pw.z > DICE_ARENA_Z || pw.z < -DICE_ARENA_Z) {
                const sign = pw.z > DICE_ARENA_Z ? 1 : -1; s.pos.z -= (pw.z - sign * DICE_ARENA_Z);
                if (s.vel.z * sign > 0) { s.vel.z *= -0.52; s.angVel.x -= sign * s.vel.y * 0.18; }
            }
        }
        s.vel.multiplyScalar(Math.max(0, 1 - (s.pos.y < DICE_RADIUS * 1.15 ? 2.2 : 0.4) * h));
        s.angVel.multiplyScalar(Math.max(0, 1 - (s.pos.y < DICE_RADIUS * 1.15 ? 3.4 : 0.85) * h));
    }
}

function getTopFaceIndex(quat, localNormals) {
    let bestIdx = 0, bestDot = -Infinity; const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < localNormals.length; i++) {
        const dot = localNormals[i].clone().applyQuaternion(quat).dot(up);
        if (dot > bestDot) { bestDot = dot; bestIdx = i; }
    }
    return bestIdx;
}

function initDiceEngine(containerEl) {
    cleanupDiceEngine();
    if (typeof THREE === 'undefined') { containerEl.innerHTML = '<div class="board-idle"><p>3D 엔진을 불러오지 못했습니다.</p></div>'; return; }

    const width = containerEl.clientWidth || 600, height = containerEl.clientHeight || 340;
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#0F172A');
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 8.2, 6.4); camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.18;
    containerEl.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#1E293B');
    const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    topPanel.position.set(0, 9, 0); topPanel.rotation.x = Math.PI / 2; envScene.add(topPanel);
    const warmPanel = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), new THREE.MeshBasicMaterial({ color: 0xffe8a3, side: THREE.DoubleSide }));
    warmPanel.position.set(8, 4.5, 5); warmPanel.lookAt(0, 0, 0); envScene.add(warmPanel);
    const coolPanel = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), new THREE.MeshBasicMaterial({ color: 0xbfdbfe, side: THREE.DoubleSide }));
    coolPanel.position.set(-8, 4, -5); coolPanel.lookAt(0, 0, 0); envScene.add(coolPanel);
    const envTarget = pmremGenerator.fromScene(envScene, 0.03);
    scene.environment = envTarget.texture; pmremGenerator.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const keyLight = new THREE.DirectionalLight(0xfff5d6, 1.15);
    keyLight.position.set(4, 10, 5); keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { near: 1, far: 25, left: -6, right: 6, top: 6, bottom: -6 });
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55); rimLight.position.set(-5, 6, -4); scene.add(rimLight);

    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(DICE_ARENA_X * 2, DICE_ARENA_Z * 2), new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.28, metalness: 0.22 }));
    floorMesh.rotation.x = -Math.PI / 2; floorMesh.receiveShadow = true; scene.add(floorMesh);
    const arenaWire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(DICE_ARENA_X * 2, 0.05, DICE_ARENA_Z * 2)), new THREE.LineBasicMaterial({ color: '#475569' }));
    arenaWire.position.y = 0.025; scene.add(arenaWire);

    const { mesh: diceMesh, localNormals, faceBases } = buildRoundedGoldOctahedron();
    scene.add(diceMesh);

    const localVertVecs = OCT_VERTS_LOCAL.map(v => new THREE.Vector3(...v));
    const state = {
        pos: new THREE.Vector3(0, DICE_REST_Y, 0), vel: new THREE.Vector3(),
        quat: new THREE.Quaternion().setFromUnitVectors(localNormals[0].clone(), new THREE.Vector3(0, 1, 0)),
        angVel: new THREE.Vector3(), isRolling: false, isSettling: false, rollTime: 0,
        targetQuat: new THREE.Quaternion(), targetFaceIdx: 0, lastBounceAt: 0
    };
    diceMesh.position.copy(state.pos); diceMesh.quaternion.copy(state.quat);

    const resizeObserver = new ResizeObserver(() => {
        const nw = containerEl.clientWidth, nh = containerEl.clientHeight;
        if (!nw || !nh) return;
        camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
    });
    resizeObserver.observe(containerEl);

    diceEngine = { scene, camera, renderer, envTarget, diceMesh, localVertVecs, localNormals, faceBases, state, resizeObserver, rafId: null, lastTime: performance.now() };

    function stepPhysics(dt) {
        const s = diceEngine.state;
        if (!s.isRolling) return;
        if (s.isSettling) {
            s.quat.slerp(s.targetQuat, 0.26); s.pos.y += (DICE_REST_Y - s.pos.y) * 0.26;
            if (s.quat.angleTo(s.targetQuat) < 0.015 && Math.abs(s.pos.y - DICE_REST_Y) < 0.015) {
                s.quat.copy(s.targetQuat); s.pos.y = DICE_REST_Y; s.vel.set(0, 0, 0); s.angVel.set(0, 0, 0);
                s.isRolling = false; s.isSettling = false;
                onDiceSettled(OCT_FACES_DEF[s.targetFaceIdx].num);
            }
            return;
        }
        s.rollTime += dt;
        simulatePhysicsStep(s, dt, localVertVecs, true);
        if (s.rollTime > 0.45 && ((s.vel.lengthSq() < 0.25 && s.angVel.lengthSq() < 0.45 && s.pos.y < DICE_RADIUS * 1.05) || s.rollTime > 3.8)) {
            const bestIdx = getTopFaceIndex(s.quat, localNormals), up = new THREE.Vector3(0, 1, 0);
            s.targetQuat.copy(new THREE.Quaternion().setFromUnitVectors(localNormals[bestIdx].clone().applyQuaternion(s.quat), up).multiply(s.quat).normalize());
            s.targetFaceIdx = bestIdx; s.isSettling = true;
        }
    }

    function animate(now) {
        if (!diceEngine) return;
        const dt = Math.min(0.033, Math.max(0.004, (now - diceEngine.lastTime) / 1000));
        diceEngine.lastTime = now;
        if (!diceEngine.state.isRolling) diceMesh.rotation.y += dt * 0.4;
        else { stepPhysics(dt); diceMesh.position.copy(diceEngine.state.pos); diceMesh.quaternion.copy(diceEngine.state.quat); }
        renderer.render(scene, camera);
        diceEngine.rafId = requestAnimationFrame(animate);
    }
    diceEngine.rafId = requestAnimationFrame(animate);
}

function throwOctahedronDice(powerPct) {
    if (!diceEngine || diceEngine.state.isRolling || diceSessionLocked) return;
    const pNorm = Math.max(0.15, Math.min(1, powerPct / 100));

    let desiredNum;
    if (Math.random() < 0.10) desiredNum = selectedDiceTarget;
    else {
        const others = [1, 2, 3, 4, 5, 6, 7, 8].filter(n => n !== selectedDiceTarget);
        desiredNum = others[Math.floor(Math.random() * others.length)];
    }
    const desiredIdx = OCT_FACES_DEF.findIndex(f => f.num === desiredNum);

    const initPos = new THREE.Vector3(-2.6, 2.2 + pNorm * 1.2, (Math.random() - 0.5) * 0.7);
    const initVel = new THREE.Vector3(3.5 + pNorm * 6.2 + (Math.random() - 0.5) * 1.5, 2.6 + pNorm * 4.2 + (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 2.4);
    const initAngVel = new THREE.Vector3(4.5 + pNorm * 6.0 + (Math.random() - 0.5) * 5.0, (Math.random() - 0.5) * 9.0, -(7.0 + pNorm * 10.5) + (Math.random() - 0.5) * 5.0);
    const initQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2));

    const dryState = { pos: initPos.clone(), vel: initVel.clone(), quat: initQuat.clone(), angVel: initAngVel.clone(), lastBounceAt: 0 };
    for (let step = 0; step < 260; step++) {
        simulatePhysicsStep(dryState, 0.016, diceEngine.localVertVecs, false);
        if (step > 30 && dryState.vel.lengthSq() < 0.25 && dryState.angVel.lengthSq() < 0.45 && dryState.pos.y < DICE_RADIUS * 1.05) break;
    }
    const landedIdx = getTopFaceIndex(dryState.quat, diceEngine.localNormals);
    const symQuat = diceEngine.faceBases[landedIdx].clone().multiply(diceEngine.faceBases[desiredIdx].clone().invert());

    const s = diceEngine.state;
    s.pos.copy(initPos); s.vel.copy(initVel); s.angVel.copy(initAngVel); s.quat.copy(initQuat.clone().multiply(symQuat).normalize());
    s.isRolling = true; s.isSettling = false; s.rollTime = 0; diceLastResult = null;
    playDiceThrowSound(); updateDiceControlsUI(true);
}

async function onDiceSettled(resultNum) {
    const hit = resultNum === selectedDiceTarget;
    diceLastResult = { target: selectedDiceTarget, result: resultNum, hit, power: Math.round(dicePowerValue) };
    diceSessionLocked = true;

    if (hit) { playWinSound(); spawnVictoryConfetti(document.querySelector('.dice-canvas-box')); }
    else playLoseSound();
    updateDiceControlsUI(false);

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        recordActivity(`주사위: 예상 ${selectedDiceTarget} → ${resultNum} (${hit ? '적중' : '실패'} · 힘 ${Math.round(dicePowerValue)}%)`);
        try {
            if (isFirebaseEnabled && db) {
                await db.ref('diceStats/' + toSafeKey(currentUser.username)).transaction(curr => {
                    const prev = curr || { name: currentUser.name || currentUser.username, username: currentUser.username, total: 0, wins: 0 };
                    return { name: currentUser.name || currentUser.username, username: currentUser.username, total: (prev.total || 0) + 1, wins: (prev.wins || 0) + (hit ? 1 : 0), lastTarget: selectedDiceTarget, lastResult: resultNum, lastHit: hit, lastAt: firebase.database.ServerValue.TIMESTAMP };
                });
                await db.ref('userStats/' + toSafeKey(currentUser.username)).transaction(curr => {
                    const prev = curr || { name: currentUser.name || currentUser.username, username: currentUser.username, role: currentUser.role, ip: clientIpCache || '-' };
                    return { ...prev, dicePlays: (prev.dicePlays || 0) + 1, diceWins: (prev.diceWins || 0) + (hit ? 1 : 0) };
                });
            } else {
                const stats = JSON.parse(localStorage.getItem('gameSiteDiceStats')) || {}, key = toSafeKey(currentUser.username);
                const prev = stats[key] || { name: currentUser.name || currentUser.username, username: currentUser.username, total: 0, wins: 0 };
                stats[key] = { name: currentUser.name || currentUser.username, username: currentUser.username, total: (prev.total || 0) + 1, wins: (prev.wins || 0) + (hit ? 1 : 0), lastTarget: selectedDiceTarget, lastResult: resultNum, lastHit: hit, lastAt: Date.now() };
                localStorage.setItem('gameSiteDiceStats', JSON.stringify(stats)); diceStatsCache = stats;

                const uStats = JSON.parse(localStorage.getItem('gameSiteUserStats')) || {};
                const up = uStats[key] || { name: currentUser.name || currentUser.username, username: currentUser.username, role: currentUser.role, ip: '-' };
                uStats[key] = { ...up, dicePlays: (up.dicePlays || 0) + 1, diceWins: (up.diceWins || 0) + (hit ? 1 : 0) };
                localStorage.setItem('gameSiteUserStats', JSON.stringify(uStats)); userStatsCache = uStats;
            }
        } catch (err) { console.error(err); }
    }

    diceExitTimer = setTimeout(() => {
        diceExitTimer = null; cleanupDiceEngine(); diceSessionLocked = false; diceLastResult = null;
        currentGameView = (currentUser?.role === 'owner' && !ownerSecretPlayMode) ? 'monitor' : 'lobby';
        lastBoardSignature = ''; setBgmMode(activeGameCache?.status === 'playing' ? 'game' : 'lobby'); renderGameBoard();
    }, DICE_EXIT_DELAY_MS);
}

function updateDiceControlsUI(isRolling) {
    const locked = isRolling || diceSessionLocked;
    document.querySelectorAll('.dice-num-btn').forEach(btn => {
        btn.disabled = locked;
        btn.classList.toggle('is-selected', Number(btn.getAttribute('data-num')) === selectedDiceTarget);
    });
    const throwBtn = document.getElementById('diceThrowBtn'), resultBanner = document.getElementById('diceOverlayResult');
    if (throwBtn) { throwBtn.disabled = locked; throwBtn.textContent = isRolling ? '굴러가는 중' : (diceSessionLocked ? '잠시 후 퇴장' : '눌러서 던지기'); }
    if (resultBanner) {
        if (isRolling) { resultBanner.className = 'dice-overlay-result'; resultBanner.innerHTML = `<span>예상: <strong>${selectedDiceTarget}</strong></span><span>힘 ${Math.round(dicePowerValue)}%</span>`; }
        else if (diceLastResult) {
            resultBanner.className = diceLastResult.hit ? 'dice-overlay-result is-hit' : 'dice-overlay-result is-miss';
            resultBanner.innerHTML = `<span>예상 <strong>${diceLastResult.target}</strong> → 결과 <strong>${diceLastResult.result}</strong></span><span class="result-tag ${diceLastResult.hit ? 'is-win' : 'is-lose'}">${diceLastResult.hit ? '적중!' : '실패'}</span>`;
        } else {
            resultBanner.className = 'dice-overlay-result'; resultBanner.innerHTML = `<span>1~8 숫자를 고르고 힘을 맞춰 던지세요</span><span>선택: <strong>${selectedDiceTarget}</strong></span>`;
        }
        resultBanner.style.display = 'flex';
    }
}

function renderDiceGameView() {
    diceSessionLocked = false;
    gameStatusTagEl.style.display = 'inline-flex'; gameStatusTagEl.textContent = '1인'; gameStatusTagEl.classList.remove('is-live');
    backToGamesBtn.style.display = 'inline-flex'; stageTitleEl.textContent = '주사위 던지기';

    gameBoardEl.innerHTML = '';
    const wrap = document.createElement('div'); wrap.className = 'dice-wrap';
    const canvasBox = document.createElement('div'); canvasBox.className = 'dice-canvas-box'; canvasBox.id = 'diceCanvasBox';
    const overlay = document.createElement('div'); overlay.id = 'diceOverlayResult'; overlay.className = 'dice-overlay-result';
    canvasBox.appendChild(overlay); wrap.appendChild(canvasBox);

    const controls = document.createElement('div'); controls.className = 'dice-controls';
    const numRow = document.createElement('div'); numRow.className = 'dice-num-row';
    for (let n = 1; n <= 8; n++) {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = n === selectedDiceTarget ? 'dice-num-btn is-selected' : 'dice-num-btn';
        btn.setAttribute('data-num', String(n)); btn.textContent = String(n);
        btn.addEventListener('click', () => { if (diceEngine?.state.isRolling || diceSessionLocked) return; selectedDiceTarget = n; diceLastResult = null; updateDiceControlsUI(false); });
        numRow.appendChild(btn);
    }
    controls.appendChild(numRow);

    const powerRow = document.createElement('div'); powerRow.className = 'dice-power-row';
    const powerBox = document.createElement('div'); powerBox.className = 'skill-box';
    powerBox.innerHTML = `<div class="skill-label"><span>던지는 힘</span><strong id="dicePowerText">${Math.round(dicePowerValue)}%</strong></div><div class="power-track"><div id="dicePowerFill" class="power-fill" style="width: ${dicePowerValue}%;"></div></div>`;
    powerRow.appendChild(powerBox);

    const throwBtn = document.createElement('button');
    throwBtn.type = 'button'; throwBtn.id = 'diceThrowBtn'; throwBtn.className = 'btn-primary btn-dice-throw'; throwBtn.textContent = '눌러서 던지기';
    powerRow.appendChild(throwBtn);

    controls.appendChild(powerRow); wrap.appendChild(controls); gameBoardEl.appendChild(wrap);

    function startCharge() {
        if (diceEngine?.state.isRolling || diceSessionLocked || isChargingPower) return;
        isChargingPower = true; dicePowerValue = 15; powerChargeDir = 1; throwBtn.textContent = '놓으면 던짐';
        function loopCharge() {
            if (!isChargingPower) return;
            dicePowerValue += powerChargeDir * 2.4;
            if (dicePowerValue >= 100) { dicePowerValue = 100; powerChargeDir = -1; }
            else if (dicePowerValue <= 15) { dicePowerValue = 15; powerChargeDir = 1; }
            const fill = document.getElementById('dicePowerFill'), txt = document.getElementById('dicePowerText');
            if (fill) fill.style.width = `${dicePowerValue}%`;
            if (txt) txt.textContent = `${Math.round(dicePowerValue)}%`;
            powerChargeRaf = requestAnimationFrame(loopCharge);
        }
        powerChargeRaf = requestAnimationFrame(loopCharge);
    }
    function releaseCharge() {
        if (!isChargingPower) return;
        isChargingPower = false;
        if (powerChargeRaf) { cancelAnimationFrame(powerChargeRaf); powerChargeRaf = null; }
        throwOctahedronDice(dicePowerValue);
    }
    throwBtn.addEventListener('pointerdown', e => { e.preventDefault(); startCharge(); });
    window.addEventListener('pointerup', releaseCharge);

    initDiceEngine(canvasBox); updateDiceControlsUI(false);
}

// =========================================================
// 공책, 수익 계산(오너 전용), 콘솔
// =========================================================
async function addAdminNote(title, content) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'owner')) return;
    const noteObj = { title: title.trim() || '메모', content: content.trim(), author: currentUser.name || currentUser.username, timestamp: isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now() };
    if (!noteObj.content) return;
    try {
        if (isFirebaseEnabled && db) await db.ref('adminNotes').push(noteObj);
        else { const notes = JSON.parse(localStorage.getItem('gameSiteAdminNotes')) || []; notes.push({ id: 'n_' + Date.now(), ...noteObj, timestamp: Date.now() }); localStorage.setItem('gameSiteAdminNotes', JSON.stringify(notes)); adminNotesCache = notes; renderGameBoard(); }
        recordActivity(`공책 작성: ${noteObj.title}`);
    } catch (err) { handleFirebaseError(err); }
}

async function deleteAdminNote(noteId) {
    try {
        if (isFirebaseEnabled && db) await db.ref('adminNotes/' + noteId).remove();
        else { const notes = (JSON.parse(localStorage.getItem('gameSiteAdminNotes')) || []).filter(n => n.id !== noteId); localStorage.setItem('gameSiteAdminNotes', JSON.stringify(notes)); adminNotesCache = notes; renderGameBoard(); }
    } catch (err) { handleFirebaseError(err); }
}

async function addFinanceEntry(type, amount, memo) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    const num = Math.abs(Math.round(Number(amount)));
    if (!num) return;
    const entry = { type: type === 'expense' ? 'expense' : 'income', amount: num, memo: (memo || '').trim() || (type === 'expense' ? '지출' : '수익'), timestamp: isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now() };
    try {
        if (isFirebaseEnabled && db) await db.ref('ownerFinance/entries').push(entry);
        else { const entries = JSON.parse(localStorage.getItem('gameSiteFinanceEntries')) || []; entries.push({ id: 'f_' + Date.now(), ...entry, timestamp: Date.now() }); localStorage.setItem('gameSiteFinanceEntries', JSON.stringify(entries)); financeEntriesCache = entries; renderGameBoard(); }
    } catch (err) { handleFirebaseError(err); }
}

async function deleteFinanceEntry(entryId) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    try {
        if (isFirebaseEnabled && db) await db.ref('ownerFinance/entries/' + entryId).remove();
        else { const entries = (JSON.parse(localStorage.getItem('gameSiteFinanceEntries')) || []).filter(f => f.id !== entryId); localStorage.setItem('gameSiteFinanceEntries', JSON.stringify(entries)); financeEntriesCache = entries; renderGameBoard(); }
    } catch (err) { handleFirebaseError(err); }
}

function appendConsoleLine(text, cls = '') {
    consoleLines.push({ text, cls });
    if (consoleLines.length > 120) consoleLines.shift();
    const outEl = document.getElementById('consoleOutput');
    if (outEl) {
        const div = document.createElement('div');
        div.className = `console-line ${cls}`.trim();
        div.textContent = text;
        outEl.appendChild(div);
        outEl.scrollTop = outEl.scrollHeight;
    }
}

async function runConsoleCommand(rawCmd) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    consoleCmdHistory.unshift(trimmed); consoleHistoryIdx = -1;
    appendConsoleLine(`> ${trimmed}`, 'is-cmd');
    const parts = trimmed.split(/\s+/), cmd = parts[0].toLowerCase(), arg1 = parts[1] || '', rest = parts.slice(2).join(' ');

    if (cmd === 'help') {
        appendConsoleLine(
            `[공통]\n  status / online / stats <이름> / check <단어> / resetgame / clearchallenges / clear` +
            (isOwner ? `\n[오너]\n  site open|close / play / resetpw <이름> / profit <금액> <메모> / resetfirst` : '')
        );
        return;
    }
    if (cmd === 'clear') { consoleLines.length = 0; const outEl = document.getElementById('consoleOutput'); if (outEl) outEl.innerHTML = ''; return; }
    if (cmd === 'status') { appendConsoleLine(`계정: ${getUsers().length}명 | 접속 중: ${getOnlineUsernames().size}명 | 김단우: ${getOwnerStatusInfo().label} | 사이트: ${siteClosed ? '닫힘' : '열림'} | 단어: ${getWordSet().size.toLocaleString()}개`); return; }
    if (cmd === 'online') {
        const list = Object.values(isFirebaseEnabled ? onlineCache : getLocalOnlineMap('gameSiteOnline'));
        if (list.length === 0) appendConsoleLine('접속자 없음');
        else list.forEach(e => appendConsoleLine(`- ${e.name} (${e.role}) · ${e.ip || '-'}`));
        return;
    }
    if (cmd === 'stats') {
        if (!arg1) { appendConsoleLine('사용법: stats <이름>', 'is-err'); return; }
        const target = getUsers().find(u => u.name === arg1 || u.username === arg1);
        if (!target) { appendConsoleLine('없는 이름', 'is-err'); return; }
        const st = userStatsCache[toSafeKey(target.username)] || {};
        appendConsoleLine(`${target.name}: 끝말잇기 ${st.wcPlays || 0}판 (${st.wcWins || 0}승 ${st.wcLosses || 0}패) | 주사위 ${st.dicePlays || 0}회 (${st.diceWins || 0}적중) | IP: ${st.ip || '-'}`);
        return;
    }
    if (cmd === 'check') {
        if (!arg1) { appendConsoleLine('사용법: check <단어>', 'is-err'); return; }
        appendConsoleLine(`'${arg1}' → 사전: ${getWordSet().has(arg1) ? '있음' : '없음'} | 이을 단어: ${countAvailableFollowUpWords(arg1, {})}개 | 반복단어: ${isDoubledWord(arg1) ? '해당' : '아님'}`);
        return;
    }
    if (cmd === 'resetgame') { await performGameReset(); appendConsoleLine('끝말잇기 초기화 완료'); recordActivity('콘솔: 끝말잇기 초기화'); return; }
    if (cmd === 'clearchallenges') {
        if (isFirebaseEnabled && db) await db.ref('wordchain/challenges').remove();
        else { challengesCache = {}; localStorage.setItem('gameSiteWordChainChallenges', '{}'); }
        appendConsoleLine('도전 요청 비움'); return;
    }
    if (cmd === 'site' && isOwner) {
        if (arg1 === 'open' || arg1 === 'close') {
            const next = arg1 === 'close';
            if (isFirebaseEnabled && db) await db.ref('meta/siteClosed').set(next);
            else { siteClosed = next; localStorage.setItem('gameSiteClosed', String(next)); applySiteClosedState(); }
            appendConsoleLine(`사이트 ${next ? '닫힘' : '열림'}`); recordActivity(next ? '사이트 닫음' : '사이트 열음');
        } else appendConsoleLine('site open | site close', 'is-err');
        return;
    }
    if (cmd === 'play' && isOwner) { ownerSecretPlayMode = true; currentGameView = 'lobby'; lastBoardSignature = ''; renderGameBoard(); return; }
    if (cmd === 'resetpw' && isOwner) {
        const target = getUsers().find(u => u.name === arg1 || u.username === arg1);
        if (!target || target.role === 'owner') { appendConsoleLine('대상 없음', 'is-err'); return; }
        const h = await hashPassword(target.username, 'ld1234'), ov = encodeOwnerView('ld1234');
        if (isFirebaseEnabled && db) await db.ref('users/' + toSafeKey(target.username)).update({ password: h, ownerView: ov, mustChangePassword: true });
        else { target.password = h; target.ownerView = ov; target.mustChangePassword = true; localStorage.setItem('gameSiteUsers', JSON.stringify(getUsers())); }
        appendConsoleLine(`${target.name} 비번 ld1234로 초기화`); return;
    }
    if (cmd === 'profit' && isOwner) {
        const amt = Number(arg1); if (!amt) { appendConsoleLine('profit <금액> <메모>', 'is-err'); return; }
        await addFinanceEntry(amt < 0 ? 'expense' : 'income', Math.abs(amt), rest || '콘솔');
        appendConsoleLine(`기록됨: ${amt >= 0 ? '+' : ''}${amt.toLocaleString()}원`); return;
    }
    if (cmd === 'resetfirst' && isOwner) {
        if (isFirebaseEnabled && db) await db.ref('meta/arrivals').remove();
        else { localStorage.removeItem('gameSiteArrivals'); arrivalsCache = {}; }
        appendConsoleLine('선착순 기록 초기화'); return;
    }
    appendConsoleLine(`알 수 없는 명령어: ${cmd}`, 'is-err');
}

// =========================================================
// 관리자 / 오너 모니터링 화면 렌더링
// =========================================================
function renderAdminMonitorView() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';

    stageTitleEl.textContent = '모니터링';
    gameStatusTagEl.style.display = 'none';
    backToGamesBtn.style.display = 'none';
    if (ownerPlayToggleBtn) {
        ownerPlayToggleBtn.style.display = isOwner ? 'inline-flex' : 'none';
        ownerPlayToggleBtn.textContent = '숨김 플레이';
    }
    if (!isOwner && activeMonitorTab === 'finance') activeMonitorTab = 'overview';

    const users = getUsers(), onlineSet = getOnlineUsernames(), game = activeGameCache;
    const challengeList = Object.values(challengesCache || {}), ownerStatus = getOwnerStatusInfo();
    const wordSet = getWordSet(), diceEntries = Object.values(diceStatsCache || {});
    const students = users.filter(u => u.role === 'user').sort((a, b) => (a.name || a.username).localeCompare(b.name || b.username, 'ko'));

    gameBoardEl.innerHTML = '';
    const shell = document.createElement('div'); shell.className = 'monitor-shell';

    const tabBar = document.createElement('div'); tabBar.className = 'monitor-tabs';
    const tabs = [
        { id: 'overview', label: '전체 통계' },
        { id: 'wordchain', label: `끝말잇기${challengeList.length > 0 ? ` (${challengeList.length})` : ''}` },
        { id: 'song', label: '노래 맞추기' },
        { id: 'dice', label: '주사위' },
        { id: 'notes', label: '공책' },
        ...(isOwner ? [{ id: 'finance', label: '수익' }] : []),
        { id: 'console', label: '콘솔' }
    ];
    tabs.forEach(t => {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = activeMonitorTab === t.id ? 'monitor-tab is-active' : 'monitor-tab';
        btn.textContent = t.label;
        btn.addEventListener('click', () => { activeMonitorTab = t.id; lastBoardSignature = ''; renderGameBoard(); });
        tabBar.appendChild(btn);
    });
    shell.appendChild(tabBar);

    const body = document.createElement('div'); body.className = 'monitor-body';

    if (activeMonitorTab === 'overview') {
        const summaryCard = document.createElement('div'); summaryCard.className = 'monitor-card';
        summaryCard.innerHTML = `
            <div class="monitor-card-head"><h3>전체 현황</h3></div>
            <div class="monitor-grid">
                <div class="monitor-stat"><span>전체 학생</span><strong>${students.length}명</strong></div>
                <div class="monitor-stat"><span>접속 중</span><strong>${onlineSet.size}명</strong></div>
                <div class="monitor-stat"><span>김단우</span><strong>${ownerStatus.label}</strong></div>
                <div class="monitor-stat"><span>사이트</span><strong>${siteClosed ? '닫힘' : '열림'}</strong></div>
                <div class="monitor-stat"><span>단어 수</span><strong>${wordSet.size.toLocaleString()}개</strong></div>
                <div class="monitor-stat"><span>끝말잇기</span><strong>${game?.status === 'playing' ? '진행 중' : '대기'}</strong></div>
            </div>`;
        body.appendChild(summaryCard);

        const arrivalCard = document.createElement('div'); arrivalCard.className = 'monitor-card';
        const fmtArr = r => arrivalsCache[r] ? `${escapeHtml(arrivalsCache[r].name)} (${formatTime(arrivalsCache[r].timestamp)})` : '-';
        arrivalCard.innerHTML = `
            <div class="monitor-card-head"><h3>선착순 접속 기록</h3></div>
            <div class="monitor-grid">
                <div class="monitor-stat"><span>1등</span><strong>${fmtArr(1)}</strong></div>
                <div class="monitor-stat"><span>2등</span><strong>${fmtArr(2)}</strong></div>
                <div class="monitor-stat"><span>3등</span><strong>${fmtArr(3)}</strong></div>
            </div>`;
        body.appendChild(arrivalCard);

        const stuCard = document.createElement('div'); stuCard.className = 'monitor-card';
        stuCard.innerHTML = `<div class="monitor-card-head"><h3>학생별 전체 통계</h3></div><ul class="monitor-list" id="allStudentStatsList"></ul>`;
        body.appendChild(stuCard);
        shell.appendChild(body); gameBoardEl.appendChild(shell);

        const ul = document.getElementById('allStudentStatsList');
        students.forEach(s => {
            const st = userStatsCache[toSafeKey(s.username)] || {}, ds = diceStatsCache[toSafeKey(s.username)] || {};
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="student-stat-row">
                    <div class="student-stat-top">
                        <span><strong>${escapeHtml(s.name)}</strong> ${onlineSet.has(s.username) ? '<span class="online-badge"><span class="online-dot"></span>접속 중</span>' : ''}</span>
                        <span style="font-size:11px; color:#64748B;">${escapeHtml(st.ip || '-')} · ${escapeHtml(formatTime(st.lastSeenAt))}</span>
                    </div>
                    <div class="student-stat-sub">
                        <span>끝말잇기: ${st.wcPlays || 0}판 (${st.wcWins || 0}승 ${st.wcLosses || 0}패)</span>
                        <span>주사위: ${ds.total ?? st.dicePlays ?? 0}회 (${ds.wins ?? st.diceWins ?? 0}적중)</span>
                        <span>맞추기: ${st.songPlays || 0}판 (${st.songWins || 0}승)</span>
                    </div>
                </div>`;
            ul.appendChild(li);
        });
        return;
    }

    if (activeMonitorTab === 'wordchain') {
        if (isOwner && challengeList.length > 0 && (!game || game.status !== 'playing')) {
            const chCard = document.createElement('div'); chCard.className = 'monitor-card';
            chCard.innerHTML = `<div class="monitor-card-head"><h3>들어온 도전 (${challengeList.length}건)</h3></div><ul class="monitor-list" id="monitorChallengeList"></ul>`;
            body.appendChild(chCard);
        }
        const wcLiveCard = document.createElement('div'); wcLiveCard.className = 'monitor-card';
        if (game && (game.status === 'playing' || game.status === 'finished')) {
            const history = Array.isArray(game.history) ? game.history : [];
            const played = history.filter(h => h.player !== 'system');
            wcLiveCard.innerHTML = `
                <div class="monitor-card-head">
                    <h3>${escapeHtml(game.challenger?.name)} vs ${escapeHtml(game.owner?.name)} (${game.status === 'playing' ? '진행 중' : '종료'})</h3>
                    <div style="display:flex; gap:6px;">
                        ${isOwner && game.status === 'playing' ? '<button type="button" id="monWcEnterBtn" class="btn-accept">대결 화면</button>' : ''}
                        <button type="button" id="monWcResetBtn" class="btn-delete">초기화</button>
                    </div>
                </div>
                <div class="monitor-grid" style="margin-bottom:10px;">
                    <div class="monitor-stat"><span>차례</span><strong>${escapeHtml(game.turn === 'owner' ? game.owner?.name : game.challenger?.name)}</strong></div>
                    <div class="monitor-stat"><span>단어 수</span><strong>${played.length}개</strong></div>
                    <div class="monitor-stat"><span>끝글자</span><strong>${escapeHtml(game.lastWord ? game.lastWord.slice(-1) : '-')}</strong></div>
                </div>
                <ul class="monitor-list" id="monWcHistoryList"></ul>`;
        } else {
            wcLiveCard.innerHTML = `<div class="monitor-card-head"><h3>끝말잇기 실시간</h3></div><p style="font-size:12px; color:#64748B;">진행 중인 대결 없음</p>`;
        }
        body.appendChild(wcLiveCard);

        const wcStatsCard = document.createElement('div'); wcStatsCard.className = 'monitor-card';
        wcStatsCard.innerHTML = `<div class="monitor-card-head"><h3>끝말잇기 학생별 전적</h3></div><ul class="monitor-list" id="monWcStatsList"></ul>`;
        body.appendChild(wcStatsCard);
        shell.appendChild(body); gameBoardEl.appendChild(shell);

        if (isOwner && challengeList.length > 0 && (!game || game.status !== 'playing')) {
            const cList = document.getElementById('monitorChallengeList');
            challengeList.forEach(c => {
                const li = document.createElement('li');
                li.innerHTML = `<span><strong>${escapeHtml(c.name)}</strong></span>`;
                const act = document.createElement('div'); act.className = 'challenge-actions';
                const acc = document.createElement('button'); acc.type = 'button'; acc.className = 'btn-accept'; acc.textContent = '수락';
                acc.addEventListener('click', () => acceptChallenge(c.username));
                const rej = document.createElement('button'); rej.type = 'button'; rej.className = 'btn-reject'; rej.textContent = '거절';
                rej.addEventListener('click', () => cancelChallenge(c.username));
                act.appendChild(acc); act.appendChild(rej); li.appendChild(act); cList.appendChild(li);
            });
        }
        const enterBtn = document.getElementById('monWcEnterBtn');
        if (enterBtn) enterBtn.addEventListener('click', () => { currentGameView = 'wordchain'; lastBoardSignature = ''; renderGameBoard(); });
        const resetBtn = document.getElementById('monWcResetBtn');
        if (resetBtn) resetBtn.addEventListener('click', async () => { if (confirm('초기화할까요?')) { await performGameReset(); recordActivity('끝말잇기 강제 초기화'); } });

        const hList = document.getElementById('monWcHistoryList');
        if (hList && game) [...(game.history || [])].reverse().forEach(h => {
            const li = document.createElement('li'); li.innerHTML = `<span><strong>${escapeHtml(h.name)}</strong></span><span>${escapeHtml(h.word)}</span>`; hList.appendChild(li);
        });
        const stList = document.getElementById('monWcStatsList');
        students.forEach(s => {
            const st = userStatsCache[toSafeKey(s.username)] || {};
            const li = document.createElement('li'); li.innerHTML = `<span><strong>${escapeHtml(s.name)}</strong></span><span>${st.wcPlays || 0}판 · ${st.wcWins || 0}승 ${st.wcLosses || 0}패</span>`; stList.appendChild(li);
        });
        return;
    }

    if (activeMonitorTab === 'song') {
        const songCard = document.createElement('div'); songCard.className = 'monitor-card';
        songCard.innerHTML = `<div class="monitor-card-head"><h3>노래 맞추기 모니터링</h3></div><p style="font-size:12px; color:#64748B; margin-bottom:10px;">게임 오픈 준비 중입니다.</p><ul class="monitor-list" id="monSongStatsList"></ul>`;
        body.appendChild(songCard); shell.appendChild(body); gameBoardEl.appendChild(shell);
        const sList = document.getElementById('monSongStatsList');
        students.forEach(s => {
            const st = userStatsCache[toSafeKey(s.username)] || {};
            const li = document.createElement('li'); li.innerHTML = `<span><strong>${escapeHtml(s.name)}</strong></span><span>${st.songPlays || 0}판 · ${st.songWins || 0}승</span>`; sList.appendChild(li);
        });
        return;
    }

    if (activeMonitorTab === 'dice') {
        const diceCard = document.createElement('div'); diceCard.className = 'monitor-card';
        diceCard.innerHTML = `<div class="monitor-card-head"><h3>주사위 던지기 현황</h3><span style="font-size:11px; color:#64748B;">${diceEntries.length}명</span></div><ul class="monitor-list" id="monDiceList" style="max-height:320px;"></ul>`;
        body.appendChild(diceCard); shell.appendChild(body); gameBoardEl.appendChild(shell);
        const dList = document.getElementById('monDiceList');
        if (diceEntries.length === 0) dList.innerHTML = '<li><span style="color:#94A3B8;">기록 없음</span></li>';
        else[...diceEntries].sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0)).forEach(d => {
            const rate = d.total > 0 ? Math.round((d.wins / d.total) * 100) : 0;
            const li = document.createElement('li');
            li.innerHTML = `<div><strong>${escapeHtml(d.name)}</strong> <span style="color:#64748B;">${d.wins || 0}/${d.total || 0}적중 (${rate}%)</span></div><span style="color:#475569;">예상 ${d.lastTarget} → ${d.lastResult} (${d.lastHit ? '적중' : '실패'}) · ${formatTime(d.lastAt)}</span>`;
            dList.appendChild(li);
        });
        return;
    }

    if (activeMonitorTab === 'notes') {
        const noteCard = document.createElement('div'); noteCard.className = 'monitor-card';
        noteCard.innerHTML = `
            <div class="monitor-card-head"><h3>공책</h3></div>
            <form id="adminNoteForm" class="note-form">
                <input type="text" id="noteTitleInput" placeholder="제목" autocomplete="off">
                <textarea id="noteContentInput" placeholder="메모 작성" required></textarea>
                <button type="submit" class="btn-primary btn-compact">저장</button>
            </form>
            <div id="adminNotesContainer"></div>`;
        body.appendChild(noteCard); shell.appendChild(body); gameBoardEl.appendChild(shell);

        document.getElementById('adminNoteForm').addEventListener('submit', async e => {
            e.preventDefault();
            const t = document.getElementById('noteTitleInput').value, c = document.getElementById('noteContentInput').value;
            if (c.trim()) await addAdminNote(t, c);
        });
        const container = document.getElementById('adminNotesContainer');
        if (adminNotesCache.length === 0) container.innerHTML = '<p style="font-size:12px; color:#94A3B8;">메모 없음</p>';
        else[...adminNotesCache].reverse().forEach(n => {
            const item = document.createElement('div'); item.className = 'note-item';
            item.innerHTML = `<div class="note-item-head"><span><strong>${escapeHtml(n.title)}</strong> · ${escapeHtml(n.author)} · ${formatTime(n.timestamp)}</span><button type="button" class="btn-delete">삭제</button></div><div class="note-item-body">${escapeHtml(n.content)}</div>`;
            item.querySelector('.btn-delete').addEventListener('click', () => deleteAdminNote(n.id));
            container.appendChild(item);
        });
        return;
    }

    if (activeMonitorTab === 'finance' && isOwner) {
        let totalIncome = 0, totalExpense = 0;
        financeEntriesCache.forEach(f => { if (f.type === 'expense') totalExpense += Number(f.amount) || 0; else totalIncome += Number(f.amount) || 0; });
        const netProfit = totalIncome - totalExpense;

        const finCard = document.createElement('div'); finCard.className = 'monitor-card';
        finCard.innerHTML = `
            <div class="monitor-card-head"><h3>수익 계산 (오너 전용)</h3></div>
            <div class="finance-summary">
                <div class="finance-box is-total"><span>순수익</span><strong>${netProfit >= 0 ? '+' : ''}${netProfit.toLocaleString()}원</strong></div>
                <div class="finance-box"><span>총 수입</span><strong>+${totalIncome.toLocaleString()}원</strong></div>
                <div class="finance-box"><span>총 지출</span><strong>-${totalExpense.toLocaleString()}원</strong></div>
            </div>
            <div class="finance-quick-row">
                <button type="button" class="btn-outline fin-quick" data-amt="1000">+1,000</button>
                <button type="button" class="btn-outline fin-quick" data-amt="5000">+5,000</button>
                <button type="button" class="btn-outline fin-quick" data-amt="10000">+10,000</button>
                <button type="button" class="btn-outline" id="finDoubleBtn">현재 수익 x2</button>
            </div>
            <form id="financeForm" class="finance-form">
                <select id="finTypeSelect" style="flex:0 0 88px;"><option value="income">수입</option><option value="expense">지출</option></select>
                <input type="number" id="finAmountInput" placeholder="금액" min="1" required style="flex:1 1 100px;">
                <input type="text" id="finMemoInput" placeholder="내역 (이름 등)" autocomplete="off" style="flex:1 1 120px;">
                <button type="submit" class="btn-primary btn-compact">추가</button>
            </form>
            <ul class="monitor-list" id="financeList"></ul>`;
        body.appendChild(finCard); shell.appendChild(body); gameBoardEl.appendChild(shell);

        document.querySelectorAll('.fin-quick').forEach(btn => {
            btn.addEventListener('click', () => addFinanceEntry('income', Number(btn.getAttribute('data-amt')), '빠른 추가'));
        });
        document.getElementById('finDoubleBtn').addEventListener('click', () => {
            if (netProfit > 0) addFinanceEntry('income', netProfit, '더블');
            else alert('순수익이 양수일 때만 2배 계산이 가능합니다.');
        });
        document.getElementById('financeForm').addEventListener('submit', async e => {
            e.preventDefault();
            await addFinanceEntry(document.getElementById('finTypeSelect').value, document.getElementById('finAmountInput').value, document.getElementById('finMemoInput').value);
        });

        const fList = document.getElementById('financeList');
        if (financeEntriesCache.length === 0) fList.innerHTML = '<li><span style="color:#94A3B8;">내역 없음</span></li>';
        else[...financeEntriesCache].reverse().forEach(f => {
            const li = document.createElement('li');
            const sign = f.type === 'expense' ? '-' : '+';
            li.innerHTML = `<span><strong>${sign}${Number(f.amount).toLocaleString()}원</strong> · ${escapeHtml(f.memo)} <span style="color:#64748B;">(${formatTime(f.timestamp)})</span></span>`;
            const delBtn = document.createElement('button'); delBtn.type = 'button'; delBtn.className = 'btn-delete'; delBtn.textContent = '삭제';
            delBtn.addEventListener('click', () => deleteFinanceEntry(f.id));
            li.appendChild(delBtn); fList.appendChild(li);
        });
        return;
    }

    if (activeMonitorTab === 'console') {
        const conCard = document.createElement('div'); conCard.className = 'monitor-card';
        conCard.innerHTML = `
            <div class="monitor-card-head"><h3>관리자 콘솔</h3></div>
            <div id="consoleOutput" class="console-output"></div>
            <form id="consoleForm" class="console-form">
                <input type="text" id="consoleInput" placeholder="명령어 입력 (help 입력 시 전체 보기)" autocomplete="off">
                <button type="submit" class="btn-primary btn-compact">실행</button>
            </form>
            <div class="console-help">
                <strong>도움말</strong><br>
                <code>help</code> 전체 명령어 · <code>status</code> 시스템 상태 · <code>online</code> 접속자/IP · <code>stats 이름</code> 학생 통계 · <code>check 단어</code> 사전 검사 · <code>resetgame</code> 끝말잇기 초기화 · <code>clearchallenges</code> 도전 비우기 · <code>clear</code> 화면 지우기
                ${isOwner ? '<br><code>site open|close</code> 사이트 열기/닫기 · <code>play</code> 숨김 플레이 · <code>resetpw 이름</code> 비번 초기화 · <code>profit 금액 메모</code> 수익 기록 · <code>resetfirst</code> 선착순 초기화' : ''}
            </div>`;
        body.appendChild(conCard); shell.appendChild(body); gameBoardEl.appendChild(shell);

        const outEl = document.getElementById('consoleOutput');
        if (consoleLines.length === 0) appendConsoleLine('관리자 콘솔 준비 완료. help 를 입력하세요.');
        else consoleLines.forEach(item => { const d = document.createElement('div'); d.className = `console-line ${item.cls}`.trim(); d.textContent = item.text; outEl.appendChild(d); });
        outEl.scrollTop = outEl.scrollHeight;

        const cInput = document.getElementById('consoleInput');
        document.getElementById('consoleForm').addEventListener('submit', e => { e.preventDefault(); const v = cInput.value; cInput.value = ''; runConsoleCommand(v); });
        cInput.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp' && consoleCmdHistory.length > 0) { e.preventDefault(); consoleHistoryIdx = Math.min(consoleCmdHistory.length - 1, consoleHistoryIdx + 1); cInput.value = consoleCmdHistory[consoleHistoryIdx]; }
            else if (e.key === 'ArrowDown') { e.preventDefault(); consoleHistoryIdx = Math.max(-1, consoleHistoryIdx - 1); cInput.value = consoleHistoryIdx === -1 ? '' : consoleCmdHistory[consoleHistoryIdx]; }
        });
    }
}

// =========================================================
// 끝말잇기 게임 액션
// =========================================================
async function sendChallenge() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'user') return;
    if (getOwnerStatusInfo().label === '오프라인') { playWrongSound(); alert('김단우님이 오프라인일 때는 도전할 수 없습니다.'); return; }
    if (activeGameCache && activeGameCache.status === 'playing') { playWrongSound(); alert('이미 다른 대결이 진행 중입니다.'); return; }

    playChallengeSound();
    const payload = { name: currentUser.name || currentUser.username, username: currentUser.username, requestedAt: isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now() };
    try {
        if (isFirebaseEnabled && db) await db.ref('wordchain/challenges/' + toSafeKey(currentUser.username)).set(payload);
        else { challengesCache[toSafeKey(currentUser.username)] = payload; localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache)); renderGameBoard(); }
        recordActivity('끝말잇기 도전');
    } catch (err) { handleFirebaseError(err); }
}

async function cancelChallenge(targetUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser')), safeKey = toSafeKey(targetUsername), ch = challengesCache[safeKey];
    try {
        if (isFirebaseEnabled && db) await db.ref('wordchain/challenges/' + safeKey).remove();
        else { delete challengesCache[safeKey]; localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache)); renderGameBoard(); }
        recordActivity(currentUser?.role === 'owner' ? `도전 거절: ${ch ? ch.name : targetUsername}` : '끝말잇기 도전 취소');
    } catch (err) { handleFirebaseError(err); }
}

async function acceptChallenge(challengerUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    if (activeGameCache && activeGameCache.status === 'playing') { alert('이미 게임이 진행 중입니다.'); return; }
    const safeKey = toSafeKey(challengerUsername), challenge = challengesCache[safeKey];
    if (!challenge) return;
    const starterChar = pickStarterChar();
    if (!starterChar) { alert('단어 목록이 비어 있습니다.'); return; }

    const nowVal = isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now();
    const newGame = {
        matchId: 'wc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        status: 'playing',
        challenger: { name: challenge.name, username: challenge.username },
        owner: { name: currentUser.name || currentUser.username, username: currentUser.username },
        turn: 'challenger',
        gameStartedAt: nowVal,
        turnStartedAt: nowVal,
        lastWord: starterChar,
        usedWords: {},
        history: [{ player: 'system', name: '제시어', word: starterChar }],
        wrongStreaks: { challenger: 0, owner: 0 },
        winner: null,
        endReason: null
    };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').set(newGame);
            await db.ref('wordchain/challenges/' + safeKey).remove();
        } else {
            activeGameCache = newGame; delete challengesCache[safeKey];
            localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
            localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache));
            processGameAudioTransitions(); renderGameBoard();
        }
        recordActivity(`끝말잇기 시작 (${challenge.name} vs ${currentUser.name}, '${starterChar}')`);
    } catch (err) { handleFirebaseError(err); }
}

async function submitWord(rawWord) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser')), game = activeGameCache;
    if (!currentUser || !game || game.status !== 'playing') return;
    const myRole = currentUser.role === 'owner' ? 'owner' : (game.challenger?.username === currentUser.username ? 'challenger' : null);
    if (!myRole || game.turn !== myRole) return;
    const word = rawWord.trim(); if (!word) return;

    const wordSet = getWordSet(), history = Array.isArray(game.history) ? game.history : [];
    const playedCount = history.filter(item => item.player !== 'system').length;
    const minProtectCount = wordSet.size >= 30 ? MIN_PROTECT_FOLLOWUP_WORDS : 1;
    let errorReason = '';

    if (!wordSet.has(word)) errorReason = '없는 단어입니다.';
    else if (game.lastWord) {
        const allowedStarts = getAllowedStartChars(game.lastWord[game.lastWord.length - 1]);
        if (!allowedStarts.includes(word[0])) errorReason = `'${allowedStarts.join(' 또는 ')}'(으)로 시작해야 합니다.`;
    }
    if (!errorReason && game.usedWords && game.usedWords[toSafeKey(word)]) errorReason = '이미 나온 단어입니다.';

    const followUpCount = !errorReason ? countAvailableFollowUpWords(word, game.usedWords) : 0;
    if (!errorReason && playedCount < HANBANG_PROTECT_WORDS && followUpCount < minProtectCount) {
        errorReason = `초반 ${HANBANG_PROTECT_WORDS}단어는 이을 단어가 ${minProtectCount}개 이상 있어야 합니다.`;
    }

    try {
        if (errorReason) {
            playWrongSound();
            const currentStreaks = game.wrongStreaks || { challenger: 0, owner: 0 }, nextWrong = (currentStreaks[myRole] || 0) + 1;
            const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';

            if (nextWrong >= MAX_WRONG_STREAK) {
                localGameError = ''; pendingWrongAnim = false;
                if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').update({ [`wrongStreaks/${myRole}`]: nextWrong, status: 'finished', winner: opponentRole, endReason: 'five_wrong' });
                else { activeGameCache.wrongStreaks[myRole] = nextWrong; activeGameCache.status = 'finished'; activeGameCache.winner = opponentRole; activeGameCache.endReason = 'five_wrong'; localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); processGameAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard(); }
                recordActivity(`끝말잇기 패배 (5회 오답: '${word}')`);
            } else {
                localGameError = `${errorReason} (${nextWrong}/${MAX_WRONG_STREAK})`; pendingWrongAnim = true;
                if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame/wrongStreaks/' + myRole).set(nextWrong);
                else { activeGameCache.wrongStreaks[myRole] = nextWrong; localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); renderGameBoard(); }
                recordActivity(`끝말잇기 오답: '${word}' (${nextWrong}/5)`);
            }
            return;
        }

        localGameError = ''; pendingWrongAnim = false;
        const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';
        const nextHistory = [...history, { player: myRole, name: currentUser.name || currentUser.username, word }];
        const myWords = nextHistory.filter(i => i.player === myRole).map(i => i.word);
        const endChar = word[word.length - 1];
        let sameEndStreak = 0;
        for (let i = myWords.length - 1; i >= 0; i--) { if (myWords[i][myWords[i].length - 1] === endChar) sameEndStreak++; else break; }

        const finishMatch = async (winnerRole, reason, logMsg) => {
            if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').update({ lastWord: word, [`usedWords/${toSafeKey(word)}`]: true, history: nextHistory, [`wrongStreaks/${myRole}`]: 0, status: 'finished', winner: winnerRole, endReason: reason });
            else { activeGameCache.lastWord = word; if (!activeGameCache.usedWords) activeGameCache.usedWords = {}; activeGameCache.usedWords[toSafeKey(word)] = true; activeGameCache.history = nextHistory; activeGameCache.wrongStreaks[myRole] = 0; activeGameCache.status = 'finished'; activeGameCache.winner = winnerRole; activeGameCache.endReason = reason; localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); processGameAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard(); }
            recordActivity(logMsg);
        };

        if (sameEndStreak >= SAME_END_FORFEIT_STREAK) return finishMatch(opponentRole, 'same_end_forfeit', `끝말잇기 강제 기권 (${SAME_END_FORFEIT_STREAK}회 연속 '${endChar}' 끝글자)`);
        if (myWords.filter(isDoubledWord).length >= DOUBLED_WORD_FORFEIT_COUNT) return finishMatch(opponentRole, 'doubled_forfeit', `끝말잇기 강제 기권 (반복 단어 ${DOUBLED_WORD_FORFEIT_COUNT}회)`);
        if (playedCount >= HANBANG_PROTECT_WORDS && followUpCount === 0) return finishMatch(myRole, 'hanbang', `끝말잇기 한방단어 승리: '${word}'`);

        if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').update({ lastWord: word, [`usedWords/${toSafeKey(word)}`]: true, history: nextHistory, [`wrongStreaks/${myRole}`]: 0, turn: opponentRole, turnStartedAt: firebase.database.ServerValue.TIMESTAMP });
        else { activeGameCache.lastWord = word; if (!activeGameCache.usedWords) activeGameCache.usedWords = {}; activeGameCache.usedWords[toSafeKey(word)] = true; activeGameCache.history = nextHistory; activeGameCache.wrongStreaks[myRole] = 0; activeGameCache.turn = opponentRole; activeGameCache.turnStartedAt = Date.now(); localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); processGameAudioTransitions(); renderGameBoard(); }
        recordActivity(`끝말잇기 단어: '${word}'`);
    } catch (err) { handleFirebaseError(err); }
}

async function forfeitGame() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser')), game = activeGameCache;
    if (!currentUser || !game || game.status !== 'playing') return;
    const myRole = currentUser.role === 'owner' ? 'owner' : (game.challenger?.username === currentUser.username ? 'challenger' : null);
    if (!myRole || !confirm('기권할까요?')) return;
    const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';
    localGameError = ''; pendingWrongAnim = false;
    try {
        if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').update({ status: 'finished', winner: opponentRole, endReason: 'forfeit' });
        else { activeGameCache.status = 'finished'; activeGameCache.winner = opponentRole; activeGameCache.endReason = 'forfeit'; localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); processGameAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard(); }
        recordActivity('끝말잇기 기권');
    } catch (err) { handleFirebaseError(err); }
}

async function forceForfeitChallenger() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser')), game = activeGameCache;
    if (currentUser?.role !== 'owner' || !game || game.status !== 'playing') return;
    const targetName = game.challenger?.name || '상대방';
    if (!confirm(`${targetName}님을 강제 기권시킬까요?`)) return;
    localGameError = ''; pendingWrongAnim = false;
    try {
        if (isFirebaseEnabled && db) await db.ref('wordchain/activeGame').update({ status: 'finished', winner: 'owner', endReason: 'forced_forfeit' });
        else { activeGameCache.status = 'finished'; activeGameCache.winner = 'owner'; activeGameCache.endReason = 'forced_forfeit'; localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache)); processGameAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard(); }
        recordActivity(`끝말잇기 강제 기권 (${targetName})`);
    } catch (err) { handleFirebaseError(err); }
}

function triggerTimeoutIfNeeded(reason = 'timeout') {
    const game = activeGameCache;
    if (!game || game.status !== 'playing' || !game.turnStartedAt) return;
    const now = getServerNow();
    const isTotal = reason === 'total_timeout';
    if (isTotal && (now - (game.gameStartedAt || game.turnStartedAt)) < TOTAL_GAME_LIMIT_MS) return;
    if (!isTotal && (now - game.turnStartedAt) < TURN_LIMIT_MS) return;

    if (isFirebaseEnabled && db) {
        db.ref('wordchain/activeGame').transaction(current => {
            if (!current || current.status !== 'playing') return;
            const n = getServerNow();
            if (isTotal && (n - (current.gameStartedAt || current.turnStartedAt)) < TOTAL_GAME_LIMIT_MS) return;
            if (!isTotal && (n - (current.turnStartedAt || 0)) < TURN_LIMIT_MS) return;
            current.status = 'finished';
            current.winner = current.turn === 'owner' ? 'challenger' : 'owner';
            current.endReason = isTotal ? 'total_timeout' : 'timeout';
            return current;
        });
    } else {
        activeGameCache.status = 'finished';
        activeGameCache.winner = game.turn === 'owner' ? 'challenger' : 'owner';
        activeGameCache.endReason = isTotal ? 'total_timeout' : 'timeout';
        localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
        processGameAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard();
    }
}

function updateTimerDisplay() {
    const game = activeGameCache;
    if (!game || game.status !== 'playing' || !game.turnStartedAt) return;
    const now = getServerNow();
    const remTurnMs = Math.max(0, TURN_LIMIT_MS - (now - game.turnStartedAt));
    const remTotalMs = Math.max(0, TOTAL_GAME_LIMIT_MS - (now - (game.gameStartedAt || game.turnStartedAt)));
    const sec = Math.ceil(remTurnMs / 1000), pct = (remTurnMs / TURN_LIMIT_MS) * 100;

    const timerTextEl = document.getElementById('turnTimerText'), totalTextEl = document.getElementById('totalTimerText'), timerBarEl = document.getElementById('turnTimerBar');
    if (timerTextEl) { timerTextEl.textContent = `${sec}초`; timerTextEl.classList.toggle('is-urgent', sec <= 5); }
    if (totalTextEl) totalTextEl.textContent = `전체 ${formatClock(remTotalMs / 1000)}`;
    if (timerBarEl) timerBarEl.style.width = `${pct}%`;

    if (sec <= 5 && sec >= 1 && sec !== lastTickSecond) { lastTickSecond = sec; playTickSound(); }
    if (remTotalMs <= 0) triggerTimeoutIfNeeded('total_timeout');
    else if (remTurnMs <= 0) triggerTimeoutIfNeeded('timeout');
}

function renderGameBoard() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) { lastBoardSignature = ''; return; }

    const isOwner = currentUser.role === 'owner', isAdmin = currentUser.role === 'admin', game = activeGameCache;
    const challengeList = Object.values(challengesCache || {}), ownerStatus = getOwnerStatusInfo();

    const isActiveParticipant = game && game.status === 'playing' && (isOwner || game.challenger?.username === currentUser.username);
    if (isActiveParticipant) currentGameView = 'wordchain';
    if (isAdmin && currentGameView !== 'monitor') currentGameView = 'monitor';
    if (isOwner && !ownerSecretPlayMode && !isActiveParticipant && currentGameView === 'lobby') currentGameView = 'monitor';

    updateOwnerStatusBadge();

    const signature = JSON.stringify({
        view: currentGameView, monitorTab: activeMonitorTab, ownerPlay: ownerSecretPlayMode,
        ownerLabel: currentGameView === 'wordchain' ? ownerStatus.label : 'hidden',
        user: currentUser.username, role: currentUser.role, game,
        challenges: isOwner ? challengeList : challengeList.filter(c => c.username === currentUser.username),
        diceStats: currentGameView === 'monitor' ? diceStatsCache : null,
        online: currentGameView === 'monitor' ? onlineCache : null,
        userStats: (currentGameView === 'monitor' || currentGameView === 'lobby') ? userStatsCache : null,
        notes: (currentGameView === 'monitor' && activeMonitorTab === 'notes') ? adminNotesCache : null,
        finance: (currentGameView === 'monitor' && activeMonitorTab === 'finance') ? financeEntriesCache : null,
        arrivals: currentGameView === 'monitor' ? arrivalsCache : null,
        siteClosed: currentGameView === 'monitor' ? siteClosed : null
    });

    if (signature === lastBoardSignature) {
        if (pendingWrongAnim) { pendingWrongAnim = false; triggerWrongVisual(); }
        return;
    }
    lastBoardSignature = signature;

    if (currentGameView !== 'dice') cleanupDiceEngine();
    if (ownerPlayToggleBtn) {
        ownerPlayToggleBtn.style.display = isOwner ? 'inline-flex' : 'none';
        ownerPlayToggleBtn.textContent = ownerSecretPlayMode ? '모니터링' : '숨김 플레이';
    }

    if (currentGameView === 'monitor') { renderAdminMonitorView(); return; }
    if (currentGameView === 'dice') { renderDiceGameView(); return; }

    // 1) 일반 사용자(및 오너 숨김 플레이) 가로 3종 게임 선택 화면
    if (currentGameView === 'lobby') {
        stageTitleEl.textContent = '게임 선택';
        backToGamesBtn.style.display = 'none';
        gameStatusTagEl.style.display = 'none';
        gameBoardEl.innerHTML = '';

        const myStat = userStatsCache[toSafeKey(currentUser.username)] || {};
        const myDice = diceStatsCache[toSafeKey(currentUser.username)] || {};
        const wrap = document.createElement('div'); wrap.className = 'lobby-wrap';

        const statsBar = document.createElement('div'); statsBar.className = 'my-stats-bar';
        statsBar.innerHTML = `
            <strong>내 기록</strong>
            <div class="my-stats-items">
                <span>끝말잇기: ${myStat.wcPlays || 0}전 ${myStat.wcWins || 0}승 ${myStat.wcLosses || 0}패</span>
                <span>주사위: ${myDice.total ?? myStat.dicePlays ?? 0}회 ${myDice.wins ?? myStat.diceWins ?? 0}적중</span>
            </div>`;
        wrap.appendChild(statsBar);

        const grid = document.createElement('div'); grid.className = 'game-menu-grid';

        const wordChainBtn = document.createElement('button');
        wordChainBtn.type = 'button'; wordChainBtn.className = 'game-option';
        wordChainBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">01</span>
                <span class="game-option-title">끝말잇기</span>
                <span class="game-option-sub">1:1 끝말잇기</span>
            </div>
            <span class="game-option-badge">들어가기</span>`;
        wordChainBtn.addEventListener('click', () => { currentGameView = 'wordchain'; lastBoardSignature = ''; renderGameBoard(); });
        grid.appendChild(wordChainBtn);

        const songBtn = document.createElement('button');
        songBtn.type = 'button'; songBtn.className = 'game-option is-disabled'; songBtn.disabled = true;
        songBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">02</span>
                <span class="game-option-title">노래 맞추기</span>
                <span class="game-option-sub">마추기아이오 형식</span>
            </div>
            <span class="game-option-badge">준비 중</span>`;
        grid.appendChild(songBtn);

        const diceBtn = document.createElement('button');
        diceBtn.type = 'button'; diceBtn.className = 'game-option';
        diceBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">03</span>
                <span class="game-option-title">주사위 던지기</span>
                <span class="game-option-sub">1~8 숫자 맞히기</span>
            </div>
            <span class="game-option-badge">들어가기</span>`;
        diceBtn.addEventListener('click', () => { currentGameView = 'dice'; diceLastResult = null; lastBoardSignature = ''; setBgmMode('game'); renderGameBoard(); });
        grid.appendChild(diceBtn);

        wrap.appendChild(grid); gameBoardEl.appendChild(wrap);
        return;
    }

    // 2) 끝말잇기 전용 화면
    stageTitleEl.textContent = '끝말잇기';
    gameStatusTagEl.style.display = 'inline-flex';
    backToGamesBtn.style.display = isActiveParticipant ? 'none' : 'inline-flex';

    if (game && (game.status === 'playing' || game.status === 'finished')) {
        const isPlaying = game.status === 'playing';
        gameStatusTagEl.textContent = isPlaying ? '진행 중' : '종료';
        gameStatusTagEl.classList.toggle('is-live', isPlaying);

        const myRole = isOwner ? 'owner' : (game.challenger?.username === currentUser.username ? 'challenger' : null);
        const isMyTurn = isPlaying && myRole === game.turn;
        const cWrong = game.wrongStreaks?.challenger || 0, oWrong = game.wrongStreaks?.owner || 0;
        const history = Array.isArray(game.history) ? game.history : [];
        const playedCount = history.filter(item => item.player !== 'system').length;

        let nextCharText = '';
        if (game.lastWord) {
            const allowed = getAllowedStartChars(game.lastWord[game.lastWord.length - 1]);
            nextCharText = allowed.length > 1 ? `'${allowed[0]}' (두음법칙 '${allowed.slice(1).join("', '")}')` : `'${allowed[0]}'`;
        }

        const turnOwnerName = game.turn === 'owner' ? game.owner.name : game.challenger.name;
        const bannerText = isPlaying ? (isMyTurn ? `내 차례 · 시작 글자: <span class="next-char-badge">${nextCharText}</span>` : `${turnOwnerName} 차례 · 다음 글자: <span class="next-char-badge">${nextCharText}</span>`) : '';
        const ruleRightHtml = playedCount < HANBANG_PROTECT_WORDS ? `<span class="hanbang-notice">한방 금지 (${playedCount}/${HANBANG_PROTECT_WORDS})</span>` : `<span>${playedCount}단어</span>`;
        const reasonMap = { timeout: '15초 시간 초과', total_timeout: '3분 전체 시간 종료', forfeit: '기권', five_wrong: '5회 연속 오답', hanbang: '한방단어', forced_forfeit: '오너 강제 기권', same_end_forfeit: '5회 연속 같은 끝글자', doubled_forfeit: '반복 단어 3회 이상' };
        const winnerName = game.winner === 'owner' ? game.owner?.name : game.challenger?.name;

        gameBoardEl.innerHTML = '';
        const wrap = document.createElement('div');
        wrap.className = (!isPlaying && myRole && game.winner !== myRole) ? 'match-wrap is-defeat-wrap' : 'match-wrap';

        const scoreboard = document.createElement('div'); scoreboard.className = 'match-scoreboard';
        scoreboard.innerHTML = `
            <div class="player-card ${isPlaying && game.turn === 'challenger' ? 'is-turn' : ''}">
                <span class="player-card-name">${escapeHtml(game.challenger?.name || '')}</span>
                <span class="player-card-meta">오답 ${cWrong} / ${MAX_WRONG_STREAK}</span>
            </div>
            <div class="timer-center">
                <div id="turnTimerText" class="timer-value">${isPlaying ? '15초' : '종료'}</div>
                <div id="totalTimerText" class="timer-total">${isPlaying ? '전체 03:00' : ''}</div>
                <div class="timer-bar-track"><div id="turnTimerBar" class="timer-bar-fill" style="width: ${isPlaying ? '100%' : '0%'};"></div></div>
            </div>
            <div class="player-card is-right ${isPlaying && game.turn === 'owner' ? 'is-turn' : ''}">
                <span class="player-card-name">${escapeHtml(game.owner?.name || '')}</span>
                <span class="player-card-meta">오답 ${oWrong} / ${MAX_WRONG_STREAK}</span>
            </div>`;
        wrap.appendChild(scoreboard);

        if (isPlaying) {
            const banner = document.createElement('div'); banner.className = 'turn-banner';
            banner.innerHTML = `<span>${bannerText}</span>${ruleRightHtml}`; wrap.appendChild(banner);
        } else {
            const resultBanner = document.createElement('div'), isMyWin = myRole && game.winner === myRole;
            resultBanner.className = isMyWin ? 'result-banner is-victory' : (myRole ? 'result-banner is-defeat' : 'result-banner');
            const resultText = document.createElement('div'); resultText.className = 'result-text';
            resultText.innerHTML = `<div class="result-headline"><strong>${escapeHtml(winnerName || '')} 승리</strong>${myRole ? `<span class="result-tag ${isMyWin ? 'is-win' : 'is-lose'}">${isMyWin ? '승리' : '패배'}</span>` : ''}</div><span>${reasonMap[game.endReason] || '종료'} · ${playedCount}단어 (잠시 후 종료)</span>`;
            resultBanner.appendChild(resultText);
            if (isOwner) {
                const closeBtn = document.createElement('button'); closeBtn.type = 'button'; closeBtn.className = 'btn-primary btn-compact'; closeBtn.textContent = '종료';
                closeBtn.addEventListener('click', performGameReset); resultBanner.appendChild(closeBtn);
            }
            wrap.appendChild(resultBanner);
            if (isMyWin) setTimeout(() => spawnVictoryConfetti(gameBoardEl), 40);
        }

        const historyBox = document.createElement('div'); historyBox.className = 'chat-history';
        history.forEach(item => {
            if (item.player === 'system') {
                const allowed = getAllowedStartChars(item.word);
                const sysDiv = document.createElement('div'); sysDiv.className = 'chat-system';
                sysDiv.innerHTML = allowed.length > 1 ? `제시어 <strong>'${escapeHtml(item.word)}'</strong> (두음법칙 '${escapeHtml(allowed.slice(1).join("', '"))}')` : `제시어 <strong>'${escapeHtml(item.word)}'</strong>`;
                historyBox.appendChild(sysDiv); return;
            }
            const isMine = myRole ? item.player === myRole : item.player === 'owner';
            const row = document.createElement('div'); row.className = isMine ? 'chat-row is-mine' : 'chat-row is-other';
            if (!isMine) { const s = document.createElement('span'); s.className = 'chat-sender'; s.textContent = item.name; row.appendChild(s); }
            const b = document.createElement('div'); b.className = 'chat-bubble'; b.textContent = item.word; row.appendChild(b);
            historyBox.appendChild(row);
        });
        wrap.appendChild(historyBox);

        if (isPlaying && myRole) {
            const inputArea = document.createElement('div'); inputArea.className = 'word-input-area';
            const form = document.createElement('form'); form.className = 'word-form';
            const input = document.createElement('input'); input.type = 'text'; input.id = 'wordInput'; input.autocomplete = 'off'; input.placeholder = isMyTurn ? '단어 입력' : '상대 차례'; input.disabled = !isMyTurn;
            const submitBtn = document.createElement('button'); submitBtn.type = 'submit'; submitBtn.className = 'btn-primary btn-compact'; submitBtn.textContent = '전송'; submitBtn.disabled = !isMyTurn;
            const forfeitBtn = document.createElement('button'); forfeitBtn.type = 'button'; forfeitBtn.className = 'btn-forfeit'; forfeitBtn.textContent = '기권'; forfeitBtn.addEventListener('click', forfeitGame);
            form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; submitWord(v); });
            form.appendChild(input); form.appendChild(submitBtn); form.appendChild(forfeitBtn);
            if (isOwner) {
                const forceBtn = document.createElement('button'); forceBtn.type = 'button'; forceBtn.className = 'btn-force-forfeit'; forceBtn.textContent = '강제 기권'; forceBtn.addEventListener('click', forceForfeitChallenger);
                form.appendChild(forceBtn);
            }
            const errP = document.createElement('p'); errP.id = 'gameErrorMsg'; errP.className = 'game-error'; errP.textContent = isMyTurn ? localGameError : '';
            inputArea.appendChild(form); inputArea.appendChild(errP); wrap.appendChild(inputArea);
            gameBoardEl.appendChild(wrap);
            if (isMyTurn) setTimeout(() => input.focus(), 0);
            if (pendingWrongAnim) { pendingWrongAnim = false; requestAnimationFrame(triggerWrongVisual); }
        } else gameBoardEl.appendChild(wrap);

        historyBox.scrollTop = historyBox.scrollHeight;
        if (isPlaying) updateTimerDisplay();
        return;
    }

    gameStatusTagEl.textContent = '대기 중'; gameStatusTagEl.classList.remove('is-live'); gameBoardEl.innerHTML = '';

    if (isOwner) {
        if (challengeList.length === 0) gameBoardEl.innerHTML = `<div class="board-idle"><p>도전 요청 대기 중</p></div>`;
        else {
            const box = document.createElement('div'); box.className = 'challenge-box';
            box.innerHTML = `<div class="challenge-title">도전 요청 (${challengeList.length}건)</div>`;
            const ul = document.createElement('ul'); ul.className = 'challenge-list';
            challengeList.forEach(c => {
                const li = document.createElement('li'); li.innerHTML = `<span><strong>${escapeHtml(c.name)}</strong></span>`;
                const act = document.createElement('div'); act.className = 'challenge-actions';
                const acc = document.createElement('button'); acc.type = 'button'; acc.className = 'btn-accept'; acc.textContent = '수락'; acc.addEventListener('click', () => acceptChallenge(c.username));
                const rej = document.createElement('button'); rej.type = 'button'; rej.className = 'btn-reject'; rej.textContent = '거절'; rej.addEventListener('click', () => cancelChallenge(c.username));
                act.appendChild(acc); act.appendChild(rej); li.appendChild(act); ul.appendChild(li);
            });
            box.appendChild(ul); gameBoardEl.appendChild(box);
        }
    } else {
        const myChallenge = challengesCache[toSafeKey(currentUser.username)];
        const idle = document.createElement('div'); idle.className = 'board-idle';
        if (myChallenge) {
            const msg = document.createElement('p'); msg.textContent = '수락 대기 중';
            const cancelBtn = document.createElement('button'); cancelBtn.type = 'button'; cancelBtn.className = 'btn-outline'; cancelBtn.textContent = '취소'; cancelBtn.addEventListener('click', () => cancelChallenge(currentUser.username));
            idle.appendChild(msg); idle.appendChild(cancelBtn);
        } else if (ownerStatus.label === '오프라인') {
            idle.innerHTML = `<p>김단우님이 오프라인일 때는 도전할 수 없습니다.</p>`;
        } else {
            const msg = document.createElement('p'); msg.textContent = `김단우 (${ownerStatus.label})`;
            const challengeBtn = document.createElement('button'); challengeBtn.type = 'button'; challengeBtn.className = 'btn-primary'; challengeBtn.textContent = '도전하기'; challengeBtn.addEventListener('click', sendChallenge);
            idle.appendChild(msg); idle.appendChild(challengeBtn);
        }
        gameBoardEl.appendChild(idle);
    }
}

function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// =========================================================
// 로그인 / 계정 관리 UI
// =========================================================
function updateScreen() {
    let currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser && isUsersLoaded) {
        const validUser = getUsers().find(u => u.username === currentUser.username);
        if (!validUser) { sessionStorage.removeItem('currentUser'); removeOwnPresence(); currentUser = null; }
        else currentUser.mustChangePassword = validUser.mustChangePassword === true;
    }
    if (siteClosed && currentUser && currentUser.role === 'user') { sessionStorage.removeItem('currentUser'); removeOwnPresence(); currentUser = null; }

    if (currentUser) {
        loginView.style.display = 'none'; mainView.style.display = 'block';
        userDisplay.textContent = currentUser.name || currentUser.username;
        if (siteLockBtn) siteLockBtn.style.display = currentUser.role === 'owner' ? 'inline-flex' : 'none';

        if (currentUser.role === 'admin' || currentUser.role === 'owner') {
            workspaceEl.classList.remove('is-solo-layout');
            adminPanel.style.display = 'block';
            updateAdminFormFields();
            if (isFirebaseEnabled) attachStaffMonitoringListeners();
            if (currentUser.role === 'admin') currentGameView = 'monitor';
            else if (!ownerSecretPlayMode && currentGameView === 'lobby') currentGameView = 'monitor';
            renderUserList(); renderActivityLogs();
        } else {
            workspaceEl.classList.add('is-solo-layout');
            detachStaffMonitoringListeners();
            adminPanel.style.display = 'none';
        }

        applySiteClosedState(); syncPresence(); updateOwnerStatusBadge(); scheduleAutoCloseIfFinished(); renderGameBoard();
        if (currentUser.mustChangePassword) showPasswordModal('forced');
    } else {
        cleanupDiceEngine(); clearAllRevealedCreds(); detachStaffMonitoringListeners(); removeOwnPresence();
        setBgmMode('lobby'); currentGameView = 'lobby'; ownerSecretPlayMode = false;
        loginView.style.display = 'flex'; mainView.style.display = 'none'; passwordModal.style.display = 'none'; lastBoardSignature = '';
        userLoginSection.style.display = 'block'; adminLoginSection.style.display = 'none'; showAdminLoginBtn.style.display = 'block';
        userLoginForm.reset(); adminLoginForm.reset(); resetAllPasswordToggles(); userErrorMessage.textContent = ''; errorMessage.textContent = '';
        applySiteClosedState();
    }
}

setInterval(updateTimerDisplay, 250);

if (isFirebaseEnabled) { updateScreen(); initFirebase(); }
else {
    initLocalUsers().then(() => { loadLocalData(); processGameAudioTransitions(); processChallengeAudioTransitions(); updateScreen(); });
    setInterval(syncPresence, 3000);
    window.addEventListener('beforeunload', removeOwnPresence);
    window.addEventListener('pagehide', removeOwnPresence);
    window.addEventListener('storage', e => {
        loadLocalData();
        const cu = JSON.parse(sessionStorage.getItem('currentUser'));
        if (cu?.role === 'owner' || cu?.role === 'admin') { renderUserList(); renderActivityLogs(); if (currentGameView === 'monitor') renderGameBoard(); }
        if (e.key === 'gameSiteOwnerPresence') { updateOwnerStatusBadge(); renderGameBoard(); }
        if (e.key === 'gameSiteClosed') applySiteClosedState();
        if (e.key === 'gameSiteUsers') updateScreen();
        if (e.key === 'gameSiteWordChainActive' || e.key === 'gameSiteWordChainChallenges') { processGameAudioTransitions(); processChallengeAudioTransitions(); scheduleAutoCloseIfFinished(); renderGameBoard(); }
    });
}

showAdminLoginBtn.addEventListener('click', () => { userLoginSection.style.display = 'none'; adminLoginSection.style.display = 'block'; showAdminLoginBtn.style.display = 'none'; userErrorMessage.textContent = ''; errorMessage.textContent = ''; resetAllPasswordToggles(); });
backToUserBtn.addEventListener('click', () => { adminLoginSection.style.display = 'none'; userLoginSection.style.display = 'block'; showAdminLoginBtn.style.display = 'block'; adminLoginForm.reset(); userErrorMessage.textContent = ''; errorMessage.textContent = ''; resetAllPasswordToggles(); });

async function ensureUsersLoaded() {
    if (isUsersLoaded || !isFirebaseEnabled || !db) return;
    const snap = await db.ref('users').once('value');
    usersCache = Object.values(snap.val() || {}); isUsersLoaded = true;
}

userLoginForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (siteClosed) { playWrongSound(); userErrorMessage.textContent = '사이트가 닫혀 있습니다.'; return; }
    const guestName = document.getElementById('guestName').value.trim(), guestPassword = document.getElementById('userPassword').value;
    if (!guestName) return;
    await ensureUsersLoaded();
    const foundUser = getUsers().find(u => u.username === guestName || u.name === guestName);
    if (!foundUser) { playWrongSound(); userErrorMessage.textContent = '없는 이름입니다.'; return; }
    if (foundUser.role === 'admin' || foundUser.role === 'owner') { playWrongSound(); userErrorMessage.textContent = '관리자 화면에서 로그인하세요.'; return; }
    const inputHash = await hashPassword(foundUser.username, guestPassword), defaultHash = await hashPassword(foundUser.username, 'ld1234');
    if (inputHash !== foundUser.password) { playWrongSound(); userErrorMessage.textContent = '비밀번호가 맞지 않습니다.'; return; }

    playLoginSound();
    const sessionData = { name: foundUser.name || foundUser.username, username: foundUser.username, role: foundUser.role, mustChangePassword: foundUser.mustChangePassword ?? (foundUser.password === defaultHash) };
    sessionStorage.setItem('currentUser', JSON.stringify(sessionData));
    currentGameView = 'lobby';
    await recordActivity('로그인', sessionData);
    await checkFirstArrivalEasterEgg(sessionData);
    updateScreen();
});

adminLoginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const usernameInput = document.getElementById('adminUsername').value.trim(), passwordInput = document.getElementById('adminPassword').value;
    await ensureUsersLoaded();
    const foundAdmin = getUsers().find(u => u.username === usernameInput && (u.role === 'admin' || u.role === 'owner'));
    if (!foundAdmin || await hashPassword(foundAdmin.username, passwordInput) !== foundAdmin.password) {
        playWrongSound(); errorMessage.textContent = '아이디나 비밀번호가 틀렸습니다.'; return;
    }
    playLoginSound();
    const sessionData = { name: foundAdmin.name || foundAdmin.username, username: foundAdmin.username, role: foundAdmin.role, mustChangePassword: false };
    sessionStorage.setItem('currentUser', JSON.stringify(sessionData));
    ownerSecretPlayMode = false;
    currentGameView = 'monitor';
    await recordActivity('관리자 로그인', sessionData);
    updateScreen();
});

logoutBtn.addEventListener('click', async () => {
    const cu = JSON.parse(sessionStorage.getItem('currentUser'));
    if (cu) await recordActivity('나가기', cu);
    cleanupDiceEngine(); clearAllRevealedCreds(); sessionStorage.removeItem('currentUser'); removeOwnPresence(); updateScreen();
});

function updateAdminFormFields() {
    if (newRoleSelect.value === 'user') {
        newDisplayNameInput.style.display = 'none'; newDisplayNameInput.required = false; newDisplayNameInput.value = '';
        newUsernameInput.placeholder = '이름'; newPasswordWrap.style.display = 'none'; newPasswordInput.required = false; newPasswordInput.value = '';
    } else {
        newDisplayNameInput.style.display = 'block'; newDisplayNameInput.required = true;
        newUsernameInput.placeholder = '아이디'; newPasswordWrap.style.display = 'block'; newPasswordInput.required = true;
    }
}
newRoleSelect.addEventListener('change', updateAdminFormFields);

createAccountForm.addEventListener('submit', async e => {
    e.preventDefault();
    const newRole = newRoleSelect.value, newUsername = newUsernameInput.value.trim();
    const newName = newRole === 'user' ? newUsername : newDisplayNameInput.value.trim();
    const rawPw = newRole === 'user' ? 'ld1234' : newPasswordInput.value;
    const users = getUsers();
    if (users.some(u => u.username === newUsername)) { playWrongSound(); alert('이미 있는 이름 또는 아이디입니다.'); return; }

    const newUserObj = { name: newName, username: newUsername, password: await hashPassword(newUsername, rawPw), ownerView: encodeOwnerView(rawPw), role: newRole, mustChangePassword: newRole === 'user' };
    try {
        if (isFirebaseEnabled && db) await db.ref('users/' + toSafeKey(newUsername)).set(newUserObj);
        else { users.push(newUserObj); localStorage.setItem('gameSiteUsers', JSON.stringify(users)); renderUserList(); }
        await recordActivity(`계정 추가: ${newName}`);
        createAccountForm.reset(); resetAllPasswordToggles(); updateAdminFormFields();
        alert(newRole === 'user' ? `${newName} 추가됨 (기본 비번: ld1234)` : `${newName} 추가됨`);
    } catch (err) { handleFirebaseError(err); }
});

async function resetUserPassword(targetUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    const target = getUsers().find(u => u.username === targetUsername);
    if (!target) return;
    const label = target.name || target.username;
    if (!confirm(`${label} 비밀번호를 ld1234로 초기화할까요?`)) return;

    const resetHash = await hashPassword(target.username, 'ld1234'), resetView = encodeOwnerView('ld1234');
    try {
        if (isFirebaseEnabled && db) await db.ref('users/' + toSafeKey(target.username)).update({ password: resetHash, ownerView: resetView, mustChangePassword: true });
        else { target.password = resetHash; target.ownerView = resetView; target.mustChangePassword = true; localStorage.setItem('gameSiteUsers', JSON.stringify(getUsers())); renderUserList(); }
        recordActivity(`비번 초기화: ${label}`);
        alert(`${label} 비밀번호가 ld1234로 초기화되었습니다.`);
    } catch (err) { handleFirebaseError(err); }
}

async function deleteUser(targetUsername) {
    const users = getUsers(), target = users.find(u => u.username === targetUsername), label = target ? (target.name || target.username) : targetUsername;
    if (!confirm(`${label} 계정을 삭제할까요?`)) return;
    try {
        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(targetUsername)).remove();
            const onlineData = (await db.ref('online').once('value')).val() || {}, updates = {};
            Object.keys(onlineData).forEach(t => { if (onlineData[t].username === targetUsername) updates['online/' + t] = null; });
            if (Object.keys(updates).length > 0) await db.ref().update(updates);
        } else {
            localStorage.setItem('gameSiteUsers', JSON.stringify(users.filter(u => u.username !== targetUsername)));
            const om = getLocalOnlineMap('gameSiteOnline'); Object.keys(om).forEach(t => { if (om[t].username === targetUsername) delete om[t]; });
            localStorage.setItem('gameSiteOnline', JSON.stringify(om)); renderUserList();
        }
        recordActivity(`계정 삭제: ${label}`);
    } catch (err) { handleFirebaseError(err); }
}

// 오너만 '보기'를 누른 상태에서만 '초기화' 버튼이 나타나도록 처리
function renderUserList() {
    const users = getUsers(), currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner', isStaff = isOwner || currentUser?.role === 'admin';
    const onlineSet = isStaff ? getOnlineUsernames() : new Set(), now = Date.now();
    userListEl.innerHTML = '';

    const roleOrder = { owner: 0, admin: 1, user: 2 };
    const sortedUsers = [...users].sort((a, b) => (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2));

    sortedUsers.forEach(user => {
        const li = document.createElement('li');
        const infoDiv = document.createElement('div'); infoDiv.className = 'user-meta';
        const nameStrong = document.createElement('strong'); nameStrong.textContent = user.name || user.username; infoDiv.appendChild(nameStrong);

        if (isStaff && onlineSet.has(user.username)) {
            const b = document.createElement('span'); b.className = 'online-badge';
            b.innerHTML = '<span class="online-dot"></span><span>접속 중</span>'; infoDiv.appendChild(b);
        }

        const isRevealed = isOwner && (revealedCredUntil.get(user.username) || 0) > now;
        if (isRevealed) {
            const credSpan = document.createElement('span'); credSpan.className = 'pw-text';
            credSpan.textContent = `· ${user.username} / ${decodeOwnerView(user.ownerView) || '알 수 없음'}`;
            infoDiv.appendChild(credSpan);
        }

        if (user.role === 'owner' || user.role === 'admin') {
            const roleTag = document.createElement('span');
            roleTag.className = user.role === 'owner' ? 'role-tag role-tag-owner' : 'role-tag';
            roleTag.textContent = user.role === 'owner' ? '오너' : '관리자';
            infoDiv.appendChild(roleTag);
        }
        li.appendChild(infoDiv);

        const actionsDiv = document.createElement('div'); actionsDiv.className = 'user-actions';
        if (isOwner) {
            const revealBtn = document.createElement('button'); revealBtn.type = 'button';
            revealBtn.className = isRevealed ? 'btn-reveal is-revealed' : 'btn-reveal';
            revealBtn.textContent = isRevealed ? '숨김' : '보기';
            revealBtn.addEventListener('click', () => toggleRevealUserCred(user.username));
            actionsDiv.appendChild(revealBtn);

            if (isRevealed && user.role !== 'owner') {
                const resetBtn = document.createElement('button'); resetBtn.type = 'button';
                resetBtn.className = 'btn-reveal'; resetBtn.textContent = '초기화';
                resetBtn.addEventListener('click', () => resetUserPassword(user.username));
                actionsDiv.appendChild(resetBtn);
            }
        }

        const canDelete = user.role !== 'owner' && user.username !== currentUser?.username && (isOwner || user.role === 'user');
        if (canDelete) {
            const delBtn = document.createElement('button'); delBtn.type = 'button'; delBtn.className = 'btn-delete'; delBtn.textContent = '삭제';
            delBtn.addEventListener('click', () => deleteUser(user.username)); actionsDiv.appendChild(delBtn);
        }
        if (actionsDiv.children.length > 0) li.appendChild(actionsDiv);
        userListEl.appendChild(li);
    });
}

function renderActivityLogs() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || (currentUser.role !== 'owner' && currentUser.role !== 'admin')) return;
    const users = getUsers(), onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap('gameSiteOnline');

    const prevFilter = logUserFilter.value || 'ALL';
    logUserFilter.innerHTML = '<option value="ALL">전체</option>';
    const roleOrder = { owner: 0, admin: 1, user: 2 };
    const sortedUsers = [...users].sort((a, b) => (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2));
    sortedUsers.forEach(u => { const o = document.createElement('option'); o.value = u.username; o.textContent = u.name || u.username; logUserFilter.appendChild(o); });
    if ([...logUserFilter.options].some(o => o.value === prevFilter)) logUserFilter.value = prevFilter;

    const filterVal = logUserFilter.value;
    userStatsListEl.innerHTML = '';
    const onlineByUser = {};
    Object.values(onlineMap).forEach(e => { if (e && e.username) onlineByUser[e.username] = e; });

    sortedUsers.filter(u => filterVal === 'ALL' || u.username === filterVal).forEach(u => {
        const stat = userStatsCache[toSafeKey(u.username)] || {}, live = onlineByUser[u.username], li = document.createElement('li');
        li.innerHTML = `
            <div class="stats-left">
                <strong>${escapeHtml(u.name || u.username)}</strong>
                ${live ? '<span class="online-badge"><span class="online-dot"></span>접속 중</span>' : '<span class="status-pill-off">오프라인</span>'}
            </div>
            <div class="stats-right"><div>${escapeHtml(live?.ip || stat.ip || '-')}</div><div>${escapeHtml(formatTime(stat.lastSeenAt))}</div></div>`;
        userStatsListEl.appendChild(li);
    });

    activityLogListEl.innerHTML = '';
    const filteredLogs = [...activityLogsCache].filter(log => log && (filterVal === 'ALL' || log.username === filterVal)).reverse();
    if (filteredLogs.length === 0) { activityLogListEl.innerHTML = '<li><span style="color:#94A3B8;">기록 없음</span></li>'; return; }
    filteredLogs.forEach(log => {
        const li = document.createElement('li');
        li.innerHTML = `<div class="activity-top"><strong>${escapeHtml(log.name || log.username)}</strong><span class="activity-meta">${escapeHtml(log.ip || '-')} · ${escapeHtml(formatTime(log.timestamp))}</span></div><div class="activity-action">${escapeHtml(log.action || '')}</div>`;
        activityLogListEl.appendChild(li);
    });
}
