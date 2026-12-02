// script.js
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

// SHA-256 해시 및 오너 전용 열람 데이터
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

const TURN_LIMIT_MS = 30000;
const MAX_WRONG_STREAK = 5;
const HANBANG_PROTECT_WORDS = 10;
const MIN_PROTECT_FOLLOWUP_WORDS = 20;
const MIN_STARTER_CHAR_WORDS = 300;
const SAME_END_FORFEIT_STREAK = 5;
const DOUBLED_WORD_FORFEIT_COUNT = 3;
const AUTO_CLOSE_DELAY_MS = 3500;
const CRED_REVEAL_MS = 5000;

let db = null;
let usersCache = [];
let onlineCache = {};
let ownerPresenceCache = {};
let userStatsCache = {};
let activityLogsCache = [];
let diceStatsCache = {};
let siteClosed = false;
let clientIpCache = sessionStorage.getItem('gameSiteClientIp') || '';

let isUsersLoaded = false;
let isConnected = false;
let staffListenersAttached = false;
let serverTimeOffset = 0;

let currentGameView = 'lobby';
let activeAdminTab = 'users';

let activeGameCache = null;
let challengesCache = {};
let lastBoardSignature = '';
let lastTurnKey = '';
let localGameError = '';
let pendingWrongAnim = false;
let autoCloseTimer = null;

let feedInitialized = false;
let challengeFeedInitialized = false;
let prevChallengeCount = 0;
let prevGameStatus = null;
let prevPlayedCount = 0;
let lastTickSecond = -1;

let pwModalMode = 'voluntary';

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
    const timerId = setTimeout(function() {
        revealedCredUntil.delete(username);
        revealedCredTimers.delete(username);
        renderUserList();
    }, CRED_REVEAL_MS);

    revealedCredTimers.set(username, timerId);
    renderUserList();
}

// =========================================================
// SHA-256 해싱 유틸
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
            for (let i = 0; i < 313; i += candidate) {
                isComposite[i] = candidate;
            }
            hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
            k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
    }

    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
        const j = ascii.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length;) {
        const w = words.slice(j, j += 16);
        const oldHash = hash;
        hash = hash.slice(0, 8);
        for (let i = 0; i < 64; i++) {
            const w15 = w[i - 15];
            const w2 = w[i - 2];
            const a = hash[0];
            const e = hash[4];
            const temp1 = hash[7]
                + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                + ((e & hash[5]) ^ ((~e) & hash[6]))
                + k[i]
                + (w[i] = (i < 16) ? w[i] : (
                    w[i - 16]
                    + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                    + w[i - 7]
                    + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                ) | 0);
            const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
            hash = [(temp1 + temp2) | 0].concat(hash);
            hash[4] = (hash[4] + temp1) | 0;
        }
        for (let i = 0; i < 8; i++) {
            hash[i] = (hash[i] + oldHash[i]) | 0;
        }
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
        return Array.from(new Uint8Array(buf))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }
    const utf8Bytes = unescape(encodeURIComponent(raw));
    return sha256Fallback(utf8Bytes);
}

// =========================================================
// 공인 IP 조회
// =========================================================
async function fetchClientIp() {
    if (clientIpCache) return clientIpCache;
    const urls = [
        'https://api64.ipify.org?format=json',
        'https://api.ipify.org?format=json'
    ];
    for (const url of urls) {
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
        } catch (e) {}
    }
    return '-';
}

fetchClientIp();

function formatTime(ts) {
    if (!ts) return '-';
    const d = new Date(ts);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${mm}/${dd} ${hh}:${mi}:${ss}`;
}

async function recordActivity(actionText, userOverride = null) {
    const user = userOverride || JSON.parse(sessionStorage.getItem('currentUser'));
    if (!user) return;

    const ip = clientIpCache || (await fetchClientIp());
    const nowTs = isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now();
    const displayName = user.name || user.username;

    const logEntry = {
        name: displayName,
        username: user.username,
        role: user.role,
        action: actionText,
        ip: ip,
        timestamp: nowTs
    };

    const statsUpdate = {
        name: displayName,
        username: user.username,
        role: user.role,
        ip: ip,
        lastSeenAt: nowTs,
        lastAction: actionText
    };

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
            stats[toSafeKey(user.username)] = { ...statsUpdate, lastSeenAt: Date.now() };
            localStorage.setItem('gameSiteUserStats', JSON.stringify(stats));
            userStatsCache = stats;

            if (user.role === 'admin' || user.role === 'owner') {
                renderActivityLogs();
            }
        }
    } catch (err) {
        console.error('로그 기록 실패:', err);
    }
}

// =========================================================
// Web Audio API 사운드 엔진
// =========================================================
let audioCtx = null;
let bgmTimer = null;
let bgmStep = 0;
let currentBgmMode = 'lobby';

function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0, slideToFreq = null) {
    try {
        const ctx = getAudioContext();
        if (!ctx || ctx.state !== 'running') return;

        const start = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, start);

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (slideToFreq) {
            osc.frequency.exponentialRampToValueAtTime(slideToFreq, start + duration);
        }

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.02);
    } catch (e) {}
}

function playClickSound() {
    playTone(620, 0.045, 'triangle', 0.06, 0, 420);
}

function playLoginSound() {
    playTone(523.25, 0.12, 'triangle', 0.08, 0);
    playTone(783.99, 0.18, 'triangle', 0.08, 0.09);
}

function playChallengeSound() {
    playTone(659.25, 0.12, 'sine', 0.09, 0);
    playTone(987.77, 0.22, 'sine', 0.09, 0.1);
}

function playGameStartSound() {
    playTone(523.25, 0.1, 'triangle', 0.08, 0);
    playTone(659.25, 0.1, 'triangle', 0.08, 0.08);
    playTone(783.99, 0.1, 'triangle', 0.08, 0.16);
    playTone(1046.5, 0.24, 'triangle', 0.09, 0.24);
}

function playWordSuccessSound() {
    playTone(587.33, 0.07, 'sine', 0.09, 0, 880);
    playTone(880, 0.09, 'sine', 0.07, 0.06);
}

function playTickSound() {
    playTone(920, 0.035, 'triangle', 0.045, 0, 700);
}

function playDiceThrowSound() {
    playTone(280, 0.14, 'triangle', 0.1, 0, 520);
}

function playDiceBounceSound(strength = 1) {
    const vol = Math.min(0.11, Math.max(0.02, strength * 0.08));
    playTone(220 + strength * 90, 0.045, 'triangle', vol, 0, 120);
}

function playWrongSound() {
    try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, now);
        filter.connect(ctx.destination);

        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(200, now);
        osc1.frequency.exponentialRampToValueAtTime(145, now + 0.11);
        gain1.gain.setValueAtTime(0.18, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc1.connect(gain1);
        gain1.connect(filter);
        osc1.start(now);
        osc1.stop(now + 0.13);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(155, now + 0.11);
        osc2.frequency.exponentialRampToValueAtTime(105, now + 0.29);
        gain2.gain.setValueAtTime(0.001, now);
        gain2.gain.setValueAtTime(0.22, now + 0.11);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc2.connect(gain2);
        gain2.connect(filter);
        osc2.start(now + 0.11);
        osc2.stop(now + 0.31);
    } catch (e) {}
}

function playWinSound() {
    playTone(523.25, 0.11, 'triangle', 0.09, 0);
    playTone(659.25, 0.11, 'triangle', 0.09, 0.1);
    playTone(783.99, 0.11, 'triangle', 0.09, 0.2);
    playTone(1046.5, 0.38, 'triangle', 0.12, 0.3);
}

function playLoseSound() {
    playTone(392.0, 0.16, 'triangle', 0.09, 0);
    playTone(349.23, 0.16, 'triangle', 0.09, 0.15);
    playTone(329.63, 0.18, 'triangle', 0.09, 0.30);
    playTone(261.63, 0.38, 'triangle', 0.09, 0.45);
}

const LOBBY_MELODY = [
    523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 523.25,
    440.00, 0, 523.25, 659.25, 587.33, 0, 493.88, 0,
    349.23, 0, 440.00, 523.25, 493.88, 0, 440.00, 392.00,
    392.00, 493.88, 587.33, 0, 659.25, 0, 523.25, 0
];
const LOBBY_BASS = [
    130.81, 0, 0, 0, 196.00, 0, 0, 0,
    110.00, 0, 0, 0, 164.81, 0, 0, 0,
    87.31,  0, 0, 0, 130.81, 0, 0, 0,
    98.00,  0, 0, 0, 146.83, 0, 0, 0
];

const GAME_MELODY = [
    523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 783.99, 659.25, 0, 587.33, 0,
    440.00, 523.25, 659.25, 523.25, 698.46, 659.25, 587.33, 523.25,
    587.33, 659.25, 783.99, 880.00, 783.99, 0, 659.25, 0
];
const GAME_BASS = [
    130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0,
    110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0,
    87.31,  0, 130.81, 0, 87.31,  0, 130.81, 0,
    98.00,  0, 146.83, 0, 196.00, 0, 146.83, 0
];

function runBgmTick() {
    if (document.hidden || !audioCtx || audioCtx.state !== 'running') return;

    const isGameMode = currentBgmMode === 'game';
    const melody = isGameMode ? GAME_MELODY : LOBBY_MELODY;
    const bass = isGameMode ? GAME_BASS : LOBBY_BASS;
    const idx = bgmStep % melody.length;

    const mNote = melody[idx];
    const bNote = bass[idx];

    if (mNote > 0) {
        playTone(mNote, isGameMode ? 0.18 : 0.28, isGameMode ? 'triangle' : 'sine', isGameMode ? 0.032 : 0.028, 0);
    }
    if (bNote > 0) {
        playTone(bNote, isGameMode ? 0.22 : 0.42, 'triangle', isGameMode ? 0.036 : 0.026, 0);
    }

    bgmStep = (bgmStep + 1) % melody.length;
}

function restartBgmLoop() {
    if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
    }
    const intervalMs = currentBgmMode === 'game' ? 230 : 320;
    bgmTimer = setInterval(runBgmTick, intervalMs);
}

function setBgmMode(mode) {
    if (currentBgmMode === mode && bgmTimer) return;
    currentBgmMode = mode;
    bgmStep = 0;
    restartBgmLoop();
}

function unlockAudioOnFirstGesture() {
    getAudioContext();
    if (!bgmTimer) {
        restartBgmLoop();
    }
}

document.addEventListener('pointerdown', unlockAudioOnFirstGesture, { passive: true });
document.addEventListener('keydown', unlockAudioOnFirstGesture, { passive: true });

document.addEventListener('click', function(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.classList.contains('btn-dice-throw')) return;
    playClickSound();
});

document.addEventListener('click', function(e) {
    const toggleBtn = e.target.closest('.btn-pw-toggle');
    if (!toggleBtn) return;

    const targetId = toggleBtn.getAttribute('data-target');
    const targetInput = document.getElementById(targetId);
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
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (input) input.type = 'password';
        btn.textContent = '보기';
    });
}

function triggerWrongVisual() {
    const inputAreaEl = document.querySelector('.word-input-area');
    const myCardEl = document.querySelector('.player-card.is-turn');
    const errEl = document.getElementById('gameErrorMsg');

    [inputAreaEl, myCardEl, errEl].forEach((el, idx) => {
        if (!el) return;
        const cls = idx === 0 ? 'is-wrong' : (idx === 1 ? 'is-wrong-card' : 'is-wrong-msg');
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

    const colors = ['#2563EB', '#60A5FA', '#BFDBFE', '#F5C242', '#1A1A1A'];
    const count = 38;

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const w = 5 + Math.random() * 6;
        const h = 7 + Math.random() * 8;
        piece.style.width = `${w}px`;
        piece.style.height = `${h}px`;
        piece.style.left = `${Math.random() * 96}%`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${1.2 + Math.random() * 1.4}s`;
        piece.style.animationDelay = `${Math.random() * 0.4}s`;
        layer.appendChild(piece);
    }

    containerEl.appendChild(layer);
    setTimeout(() => {
        if (layer.parentNode) layer.remove();
    }, 2800);
}

// =========================================================
// 단어 사전 + 끝말잇기 유틸
// =========================================================
let WORD_SET = null;
let START_CHAR_MAP = null;

function ensureDictionaryBuilt() {
    if (WORD_SET && START_CHAR_MAP) return;

    const source = typeof WORD_LIST !== 'undefined' && Array.isArray(WORD_LIST)
        ? WORD_LIST
        : [];

    WORD_SET = new Set();
    START_CHAR_MAP = new Map();

    for (let i = 0; i < source.length; i++) {
        const w = String(source[i]).trim();
        if (!w || WORD_SET.has(w)) continue;
        WORD_SET.add(w);

        const firstChar = w[0];
        let bucket = START_CHAR_MAP.get(firstChar);
        if (!bucket) {
            bucket = [];
            START_CHAR_MAP.set(firstChar, bucket);
        }
        bucket.push(w);
    }
}

function getWordSet() {
    ensureDictionaryBuilt();
    return WORD_SET;
}

function getServerNow() {
    return Date.now() + serverTimeOffset;
}

function toSafeKey(str) {
    return str.replace(/[.#$\[\]\/]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}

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

    if (cho === 2 && yVowels.has(jung)) {
        results.push(String.fromCharCode(0xAC00 + (11 * 21 + jung) * 28 + jong));
    }

    if (cho === 5) {
        const newCho = yVowels.has(jung) ? 11 : 2;
        results.push(String.fromCharCode(0xAC00 + (newCho * 21 + jung) * 28 + jong));
    }

    return results;
}

function countFollowUpWords(ch) {
    ensureDictionaryBuilt();
    const starts = getAllowedStartChars(ch);
    let count = 0;
    for (let i = 0; i < starts.length; i++) {
        const bucket = START_CHAR_MAP.get(starts[i]);
        if (bucket) count += bucket.length;
    }
    return count;
}

function countAvailableFollowUpWords(word, usedWordsObj) {
    ensureDictionaryBuilt();
    const lastChar = word[word.length - 1];
    const allowedStarts = getAllowedStartChars(lastChar);
    const used = usedWordsObj || {};
    let count = 0;

    for (let i = 0; i < allowedStarts.length; i++) {
        const candidates = START_CHAR_MAP.get(allowedStarts[i]);
        if (!candidates) continue;

        for (let j = 0; j < candidates.length; j++) {
            const candidate = candidates[j];
            if (candidate === word) continue;
            if (!used[toSafeKey(candidate)]) {
                count++;
            }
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

        const totalFollowUps = countFollowUpWords(ch);
        if (totalFollowUps >= MIN_STARTER_CHAR_WORDS) {
            if (list.some(w => countAvailableFollowUpWords(w, {}) >= minProtect)) {
                candidates.push(ch);
            }
        }
    }

    if (candidates.length > 0) {
        return candidates[Math.floor(Math.random() * candidates.length)];
    }

    let bestChar = '';
    let bestCount = 0;
    for (const [ch] of START_CHAR_MAP.entries()) {
        const code = ch.charCodeAt(0);
        if (code < 0xAC00 || code > 0xD7A3) continue;
        const total = countFollowUpWords(ch);
        if (total > bestCount) {
            bestCount = total;
            bestChar = ch;
        }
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
    const isV7 = localStorage.getItem('gameSiteUsers_v7');

    if (!isV7) {
        const migrated = [];
        for (const def of DEFAULT_USERS) {
            const existing = users.find(u => u.username === def.username);
            if (existing) {
                const pw = existing.password && isSha256Hex(existing.password)
                    ? existing.password
                    : await hashPassword(existing.username, existing.password || 'ld1234');
                const ov = existing.ownerView || (!isSha256Hex(existing.password) && existing.password
                    ? encodeOwnerView(existing.password)
                    : def.ownerView);
                migrated.push({
                    name: existing.name || def.name,
                    username: existing.username,
                    password: pw,
                    ownerView: ov,
                    role: existing.role || def.role,
                    mustChangePassword: existing.mustChangePassword ?? def.mustChangePassword ?? false
                });
            } else {
                migrated.push({ ...def });
            }
        }
        for (const extra of users) {
            if (!migrated.some(m => m.username === extra.username)) {
                const pw = isSha256Hex(extra.password)
                    ? extra.password
                    : await hashPassword(extra.username, extra.password || 'ld1234');
                const ov = extra.ownerView || (!isSha256Hex(extra.password) && extra.password
                    ? encodeOwnerView(extra.password)
                    : '');
                migrated.push({ ...extra, password: pw, ownerView: ov });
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
    const now = Date.now();
    const active = {};
    Object.keys(raw).forEach(key => {
        if (now - raw[key].lastSeen <= ONLINE_TIMEOUT_MS) {
            active[key] = raw[key];
        }
    });
    return active;
}

function loadLocalData() {
    activeGameCache = JSON.parse(localStorage.getItem('gameSiteWordChainActive')) || null;
    challengesCache = JSON.parse(localStorage.getItem('gameSiteWordChainChallenges')) || {};
    ownerPresenceCache = getLocalOnlineMap('gameSiteOwnerPresence');
    userStatsCache = JSON.parse(localStorage.getItem('gameSiteUserStats')) || {};
    activityLogsCache = JSON.parse(localStorage.getItem('gameSiteActivityLogs')) || [];
    diceStatsCache = JSON.parse(localStorage.getItem('gameSiteDiceStats')) || {};
    siteClosed = localStorage.getItem('gameSiteClosed') === 'true';
}

function processGameAudioTransitions() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    const status = game?.status || null;
    const history = Array.isArray(game?.history) ? game.history : [];
    const playedCount = history.filter(item => item.player !== 'system').length;

    setBgmMode((status === 'playing' || currentGameView === 'dice') ? 'game' : 'lobby');

    if (!feedInitialized) {
        feedInitialized = true;
        prevGameStatus = status;
        prevPlayedCount = playedCount;
        return;
    }

    if (currentUser) {
        if (status === 'playing' && prevGameStatus !== 'playing') {
            lastTickSecond = -1;
            playGameStartSound();
        } else if (status === 'playing' && playedCount > prevPlayedCount) {
            lastTickSecond = -1;
            playWordSuccessSound();
        } else if (status === 'finished' && prevGameStatus === 'playing') {
            const myRole = currentUser.role === 'owner'
                ? 'owner'
                : (game.challenger?.username === currentUser.username ? 'challenger' : null);

            if (myRole && game.winner !== myRole) {
                playLoseSound();
            } else {
                playWinSound();
            }
        }
    }

    prevGameStatus = status;
    prevPlayedCount = playedCount;
}

function processChallengeAudioTransitions() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const count = Object.keys(challengesCache || {}).length;

    if (!challengeFeedInitialized) {
        challengeFeedInitialized = true;
        prevChallengeCount = count;
        return;
    }

    if (currentUser?.role === 'owner' && count > prevChallengeCount) {
        playChallengeSound();
    }
    prevChallengeCount = count;
}

function scheduleAutoCloseIfFinished() {
    const game = activeGameCache;
    if (!game || game.status !== 'finished') {
        if (autoCloseTimer) {
            clearTimeout(autoCloseTimer);
            autoCloseTimer = null;
        }
        return;
    }

    if (autoCloseTimer) return;

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';
    const isChallenger = game.challenger?.username === currentUser?.username;
    if (!isOwner && !isChallenger) return;

    const delay = isOwner ? AUTO_CLOSE_DELAY_MS : AUTO_CLOSE_DELAY_MS + 700;
    autoCloseTimer = setTimeout(async function() {
        autoCloseTimer = null;
        if (!activeGameCache || activeGameCache.status !== 'finished') return;
        await performGameReset();
    }, delay);
}

async function performGameReset() {
    localGameError = '';
    pendingWrongAnim = false;
    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').remove();
        } else {
            activeGameCache = null;
            localStorage.removeItem('gameSiteWordChainActive');
            processGameAudioTransitions();
            renderGameBoard();
        }
    } catch (err) {
        console.error('게임 정리 오류:', err);
    }
}

// =========================================================
// Firebase 초기화 및 데이터 동기화
// =========================================================
async function initFirebase() {
    try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();

        db.ref('.info/serverTimeOffset').on('value', function(snap) {
            serverTimeOffset = snap.val() || 0;
        });

        db.ref('.info/connected').on('value', function(snapshot) {
            isConnected = snapshot.val() === true;
            if (isConnected) {
                syncPresence();
            }
        });

        const v7Snap = await db.ref('meta/v7OwnerView').once('value');
        if (!v7Snap.val()) {
            const existingSnap = await db.ref('users').once('value');
            const existingUsers = existingSnap.val() || {};
            const updates = {};

            for (const def of DEFAULT_USERS) {
                const key = toSafeKey(def.username);
                const ex = existingUsers[key];
                if (ex) {
                    const pw = ex.password && isSha256Hex(ex.password)
                        ? ex.password
                        : await hashPassword(ex.username, ex.password || 'ld1234');
                    const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password
                        ? encodeOwnerView(ex.password)
                        : (pw === def.password ? def.ownerView : ''));
                    updates[`users/${key}`] = {
                        name: ex.name || def.name,
                        username: ex.username,
                        password: pw,
                        ownerView: ov,
                        role: ex.role || def.role,
                        mustChangePassword: ex.mustChangePassword ?? def.mustChangePassword ?? false
                    };
                } else {
                    updates[`users/${key}`] = def;
                }
            }

            for (const key of Object.keys(existingUsers)) {
                if (!updates[`users/${key}`]) {
                    const ex = existingUsers[key];
                    const pw = isSha256Hex(ex.password)
                        ? ex.password
                        : await hashPassword(ex.username, ex.password || 'ld1234');
                    const ov = ex.ownerView || (!isSha256Hex(ex.password) && ex.password
                        ? encodeOwnerView(ex.password)
                        : '');
                    updates[`users/${key}`] = { ...ex, password: pw, ownerView: ov };
                }
            }

            updates['meta/v7OwnerView'] = true;
            await db.ref().update(updates);
        }

        db.ref('users').on('value', function(snapshot) {
            const data = snapshot.val() || {};
            usersCache = Object.values(data);
            isUsersLoaded = true;
            updateScreen();
        }, handleFirebaseError);

        db.ref('meta/siteClosed').on('value', function(snapshot) {
            siteClosed = snapshot.val() === true;
            applySiteClosedState();
        });

        db.ref('ownerPresence').on('value', function(snapshot) {
            ownerPresenceCache = snapshot.val() || {};
            updateOwnerStatusBadge();
            renderGameBoard();
        });

        db.ref('wordchain/activeGame').on('value', function(snapshot) {
            activeGameCache = snapshot.val() || null;
            const turnKey = activeGameCache
                ? `${activeGameCache.status}_${activeGameCache.turn}_${(activeGameCache.history || []).length}`
                : 'none';
            if (turnKey !== lastTurnKey) {
                localGameError = '';
                lastTurnKey = turnKey;
            }
            processGameAudioTransitions();
            updateOwnerStatusBadge();
            scheduleAutoCloseIfFinished();
            renderGameBoard();
        }, handleFirebaseError);

        db.ref('wordchain/challenges').on('value', function(snapshot) {
            challengesCache = snapshot.val() || {};
            processChallengeAudioTransitions();
            renderGameBoard();
        }, handleFirebaseError);
    } catch (err) {
        handleFirebaseError(err);
    }
}

function attachStaffMonitoringListeners() {
    if (!db || staffListenersAttached) return;
    staffListenersAttached = true;

    db.ref('online').on('value', function(snapshot) {
        onlineCache = snapshot.val() || {};
        renderUserList();
        renderActivityLogs();
        if (currentGameView === 'monitor') renderGameBoard();
    });

    db.ref('userStats').on('value', function(snapshot) {
        userStatsCache = snapshot.val() || {};
        renderActivityLogs();
    });

    db.ref('diceStats').on('value', function(snapshot) {
        diceStatsCache = snapshot.val() || {};
        if (currentGameView === 'monitor') renderGameBoard();
    });

    db.ref('activityLogs').limitToLast(200).on('value', function(snapshot) {
        const list = [];
        snapshot.forEach(child => {
            list.push(child.val());
        });
        activityLogsCache = list;
        renderActivityLogs();
    });
}

function detachStaffMonitoringListeners() {
    if (!db || !staffListenersAttached) return;
    db.ref('online').off('value');
    db.ref('userStats').off('value');
    db.ref('diceStats').off('value');
    db.ref('activityLogs').off('value');
    staffListenersAttached = false;
    onlineCache = {};
    userStatsCache = {};
    diceStatsCache = {};
    activityLogsCache = [];
}

function syncPresence() {
    const tabId = getTabId();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (isFirebaseEnabled) {
        if (!db || !isConnected) return;
        const onlineRef = db.ref('online/' + tabId);
        const ownerRef = db.ref('ownerPresence/' + tabId);

        if (currentUser) {
            const payload = {
                name: currentUser.name || currentUser.username,
                username: currentUser.username,
                role: currentUser.role,
                ip: clientIpCache || '-',
                connectedAt: firebase.database.ServerValue.TIMESTAMP
            };

            onlineRef.onDisconnect().remove().then(function() {
                onlineRef.set(payload);
            });

            if (currentUser.role === 'owner') {
                ownerRef.onDisconnect().remove().then(function() {
                    ownerRef.set({
                        online: true,
                        connectedAt: firebase.database.ServerValue.TIMESTAMP
                    });
                });
            } else {
                ownerRef.onDisconnect().cancel();
                ownerRef.remove();
            }
        } else {
            onlineRef.onDisconnect().cancel();
            onlineRef.remove();
            ownerRef.onDisconnect().cancel();
            ownerRef.remove();
        }
    } else {
        const onlineMap = getLocalOnlineMap('gameSiteOnline');
        const ownerMap = getLocalOnlineMap('gameSiteOwnerPresence');

        if (currentUser) {
            onlineMap[tabId] = {
                name: currentUser.name || currentUser.username,
                username: currentUser.username,
                role: currentUser.role,
                ip: clientIpCache || '로컬',
                lastSeen: Date.now()
            };
            if (currentUser.role === 'owner') {
                ownerMap[tabId] = { online: true, lastSeen: Date.now() };
            } else {
                delete ownerMap[tabId];
            }
        } else {
            delete onlineMap[tabId];
            delete ownerMap[tabId];
        }

        localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));
        localStorage.setItem('gameSiteOwnerPresence', JSON.stringify(ownerMap));
        onlineCache = onlineMap;
        ownerPresenceCache = ownerMap;
        updateOwnerStatusBadge();
        if (currentUser?.role === 'admin' || currentUser?.role === 'owner') {
            renderUserList();
            renderActivityLogs();
        }
    }
}

function removeOwnPresence() {
    const tabId = sessionStorage.getItem('gameSiteTabId');
    if (!tabId) return;

    if (isFirebaseEnabled) {
        if (db) {
            db.ref('online/' + tabId).onDisconnect().cancel();
            db.ref('online/' + tabId).remove();
            db.ref('ownerPresence/' + tabId).onDisconnect().cancel();
            db.ref('ownerPresence/' + tabId).remove();
        }
    } else {
        const onlineMap = JSON.parse(localStorage.getItem('gameSiteOnline')) || {};
        delete onlineMap[tabId];
        localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));

        const ownerMap = JSON.parse(localStorage.getItem('gameSiteOwnerPresence')) || {};
        delete ownerMap[tabId];
        localStorage.setItem('gameSiteOwnerPresence', JSON.stringify(ownerMap));
        ownerPresenceCache = ownerMap;
    }
}

function getUsers() {
    if (isFirebaseEnabled) {
        return usersCache;
    }
    return JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
}

function getOnlineUsernames() {
    const onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap('gameSiteOnline');
    const set = new Set();
    Object.values(onlineMap).forEach(entry => {
        if (entry && entry.username) {
            set.add(entry.username);
        }
    });
    return set;
}

function getOwnerStatusInfo() {
    if (activeGameCache && activeGameCache.status === 'playing') {
        return { label: '게임 중', cls: 'is-playing' };
    }
    const map = isFirebaseEnabled ? ownerPresenceCache : getLocalOnlineMap('gameSiteOwnerPresence');
    if (map && Object.keys(map).length > 0) {
        return { label: '대기 중', cls: 'is-waiting' };
    }
    return { label: '오프라인', cls: '' };
}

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
    if (currentGameView !== 'wordchain') {
        ownerStatusBadgeEl.style.display = 'none';
        return;
    }
    const status = getOwnerStatusInfo();
    ownerStatusBadgeEl.style.display = 'inline-flex';
    ownerStatusBadgeEl.className = `owner-status-tag ${status.cls}`.trim();
    ownerStatusBadgeEl.innerHTML = `<span class="owner-status-dot"></span><span>김단우 · ${status.label}</span>`;
}

function applySiteClosedState() {
    if (siteClosedNotice) {
        siteClosedNotice.style.display = siteClosed ? 'block' : 'none';
    }
    if (userLoginSubmitBtn) {
        userLoginSubmitBtn.disabled = siteClosed;
    }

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
    siteLockBtn.addEventListener('click', async function() {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (currentUser?.role !== 'owner') return;

        const nextState = !siteClosed;
        const confirmMsg = nextState
            ? '일반 접속을 막고 사이트를 닫을까요?'
            : '사이트를 다시 열까요?';

        if (!confirm(confirmMsg)) return;

        try {
            if (isFirebaseEnabled && db) {
                await db.ref('meta/siteClosed').set(nextState);
            } else {
                siteClosed = nextState;
                localStorage.setItem('gameSiteClosed', String(nextState));
                applySiteClosedState();
            }
            recordActivity(nextState ? '사이트 닫음' : '사이트 열음');
        } catch (err) {
            handleFirebaseError(err);
        }
    });
}

function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    if (tabName === 'users') {
        tabUsersBtn.classList.add('is-active');
        tabLogsBtn.classList.remove('is-active');
        usersTabContent.classList.add('is-active');
        logsTabContent.classList.remove('is-active');
    } else {
        clearAllRevealedCreds();
        renderUserList();
        tabLogsBtn.classList.add('is-active');
        tabUsersBtn.classList.remove('is-active');
        logsTabContent.classList.add('is-active');
        usersTabContent.classList.remove('is-active');
        renderActivityLogs();
    }
}

tabUsersBtn.addEventListener('click', () => switchAdminTab('users'));
tabLogsBtn.addEventListener('click', () => switchAdminTab('logs'));
logUserFilter.addEventListener('change', renderActivityLogs);

backToGamesBtn.addEventListener('click', function() {
    cleanupDiceEngine();
    currentGameView = 'lobby';
    lastBoardSignature = '';
    setBgmMode(activeGameCache?.status === 'playing' ? 'game' : 'lobby');
    renderGameBoard();
});

// =========================================================
// 비밀번호 변경 모달
// =========================================================
function showPasswordModal(mode = 'voluntary') {
    pwModalMode = mode;
    changePasswordForm.reset();
    resetAllPasswordToggles();
    pwModalError.textContent = '';

    if (mode === 'forced') {
        pwModalTitle.textContent = '비밀번호 변경';
        pwModalNotice.textContent = '첫 접속입니다. 새 비밀번호를 설정해야 이용할 수 있습니다.';
        currentPwFieldGroup.style.display = 'none';
        currentPasswordInput.required = false;
        closePwModalBtn.style.display = 'none';
    } else {
        pwModalTitle.textContent = '비밀번호 변경';
        pwModalNotice.textContent = '';
        currentPwFieldGroup.style.display = 'block';
        currentPasswordInput.required = true;
        closePwModalBtn.style.display = 'block';
    }

    passwordModal.style.display = 'flex';
}

function hidePasswordModal() {
    if (pwModalMode === 'forced') return;
    passwordModal.style.display = 'none';
}

openChangePwBtn.addEventListener('click', () => showPasswordModal('voluntary'));
closePwModalBtn.addEventListener('click', hidePasswordModal);

changePasswordForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;

    await ensureUsersLoaded();
    const users = getUsers();
    const targetUser = users.find(u => u.username === currentUser.username);
    if (!targetUser) {
        pwModalError.textContent = '계정을 찾을 수 없습니다.';
        return;
    }

    const currentPwVal = currentPasswordInput.value;
    const newPwVal = newPasswordInputModal.value;
    const confirmPwVal = confirmPasswordInput.value;

    if (pwModalMode !== 'forced') {
        const currentHash = await hashPassword(targetUser.username, currentPwVal);
        if (targetUser.password !== currentHash) {
            playWrongSound();
            pwModalError.textContent = '현재 비밀번호가 맞지 않습니다.';
            return;
        }
    }

    if (newPwVal === 'ld1234') {
        playWrongSound();
        pwModalError.textContent = '기본 비밀번호(ld1234)는 사용할 수 없습니다.';
        return;
    }

    if (newPwVal.length < 4) {
        playWrongSound();
        pwModalError.textContent = '4자 이상 입력해 주세요.';
        return;
    }

    if (newPwVal !== confirmPwVal) {
        playWrongSound();
        pwModalError.textContent = '새 비밀번호가 서로 다릅니다.';
        return;
    }

    try {
        const newHash = await hashPassword(targetUser.username, newPwVal);
        const newOwnerView = encodeOwnerView(newPwVal);

        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(targetUser.username)).update({
                password: newHash,
                ownerView: newOwnerView,
                mustChangePassword: false
            });
        } else {
            targetUser.password = newHash;
            targetUser.ownerView = newOwnerView;
            targetUser.mustChangePassword = false;
            localStorage.setItem('gameSiteUsers', JSON.stringify(users));
        }

        sessionStorage.setItem('currentUser', JSON.stringify({
            ...currentUser,
            mustChangePassword: false
        }));

        await recordActivity('비밀번호 변경');
        playLoginSound();
        alert('비밀번호를 바꿨습니다.');
        pwModalMode = 'voluntary';
        passwordModal.style.display = 'none';
        renderUserList();
    } catch (err) {
        handleFirebaseError(err);
    }
});

// =========================================================
// Three.js 둥근 금 재질 3D 팔면체 주사위 (물리 공식 + 힘 조절)
// =========================================================
let diceEngine = null;
let selectedDiceTarget = 1;
let dicePowerValue = 50;
let isChargingPower = false;
let powerChargeDir = 1;
let powerChargeRaf = null;
let diceLastResult = null;

const DICE_RADIUS = 1.25;
const DICE_LP_POWER = 1.24;
const DICE_REST_Y = DICE_RADIUS * Math.pow(3, 0.5 - 1 / DICE_LP_POWER);
const DICE_ARENA_X = 4.1;
const DICE_ARENA_Z = 2.6;
const DICE_MASS = 1.0;
const DICE_INERTIA = (1 / 5) * DICE_MASS * DICE_RADIUS * DICE_RADIUS;

const OCT_VERTS_LOCAL = [
    [0, DICE_RADIUS, 0],
    [0, -DICE_RADIUS, 0],
    [0, 0, DICE_RADIUS],
    [0, 0, -DICE_RADIUS],
    [DICE_RADIUS, 0, 0],
    [-DICE_RADIUS, 0, 0]
];

const OCT_FACES_DEF = [
    { indices: [0, 2, 4], num: 1 },
    { indices: [0, 4, 3], num: 2 },
    { indices: [0, 5, 2], num: 3 },
    { indices: [0, 3, 5], num: 4 },
    { indices: [1, 4, 2], num: 5 },
    { indices: [1, 3, 4], num: 6 },
    { indices: [1, 2, 5], num: 7 },
    { indices: [1, 5, 3], num: 8 }
];

function createDiceNumberTexture(num) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 256, 256);

    ctx.fillStyle = (num === 1 || num === 8) ? '#1D4ED8' : '#1A1A1A';
    ctx.font = 'bold 138px GMarketSans, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(num), 128, 128);

    if (num === 6) {
        ctx.fillRect(88, 206, 80, 10);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
}

function buildRoundedGoldOctahedron() {
    const geo = new THREE.OctahedronGeometry(DICE_RADIUS, 4);
    const posAttr = geo.attributes.position;
    const normAttr = geo.attributes.normal;
    const p = DICE_LP_POWER;

    for (let i = 0; i < posAttr.count; i++) {
        let x = posAttr.getX(i);
        let y = posAttr.getY(i);
        let z = posAttr.getZ(i);
        const ax = Math.abs(x);
        const ay = Math.abs(y);
        const az = Math.abs(z);
        const lp = Math.pow(Math.pow(ax, p) + Math.pow(ay, p) + Math.pow(az, p), 1 / p);
        if (lp > 0) {
            const s = DICE_RADIUS / lp;
            x *= s;
            y *= s;
            z *= s;
            posAttr.setXYZ(i, x, y, z);

            const gx = Math.sign(x) * Math.pow(Math.abs(x), p - 1);
            const gy = Math.sign(y) * Math.pow(Math.abs(y), p - 1);
            const gz = Math.sign(z) * Math.pow(Math.abs(z), p - 1);
            const gLen = Math.hypot(gx, gy, gz) || 1;
            normAttr.setXYZ(i, gx / gLen, gy / gLen, gz / gLen);
        }
    }
    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;

    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xF5C242,
        metalness: 0.92,
        roughness: 0.16,
        envMapIntensity: 1.35
    });

    const mesh = new THREE.Mesh(geo, goldMat);
    mesh.castShadow = true;

    const localNormals = [];
    const faceDist = DICE_RADIUS / Math.pow(3, 1 / p);
    const decalGeo = new THREE.CircleGeometry(0.42, 24);

    OCT_FACES_DEF.forEach(face => {
        const [ia, ib, ic] = face.indices;
        const va = OCT_VERTS_LOCAL[ia];
        const vb = OCT_VERTS_LOCAL[ib];
        const vc = OCT_VERTS_LOCAL[ic];

        const e1 = new THREE.Vector3(vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]);
        const e2 = new THREE.Vector3(vc[0] - va[0], vc[1] - va[1], vc[2] - va[2]);
        const n = new THREE.Vector3().crossVectors(e1, e2).normalize();
        localNormals.push(n);

        // 각 면의 정확히 중앙 표면에 숫자 데칼 부착
        const sx = Math.sign(n.x) * faceDist;
        const sy = Math.sign(n.y) * faceDist;
        const sz = Math.sign(n.z) * faceDist;
        const center = new THREE.Vector3(sx, sy, sz).addScaledVector(n, 0.012);

        const decalMat = new THREE.MeshBasicMaterial({
            map: createDiceNumberTexture(face.num),
            transparent: true,
            depthWrite: false
        });
        const decal = new THREE.Mesh(decalGeo, decalMat);
        decal.position.copy(center);
        decal.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
        mesh.add(decal);
    });

    return { mesh, localNormals };
}

function cleanupDiceEngine() {
    if (powerChargeRaf) {
        cancelAnimationFrame(powerChargeRaf);
        powerChargeRaf = null;
    }
    isChargingPower = false;
    if (diceEngine) {
        if (diceEngine.rafId) cancelAnimationFrame(diceEngine.rafId);
        if (diceEngine.resizeObserver) diceEngine.resizeObserver.disconnect();
        if (diceEngine.envTarget) diceEngine.envTarget.dispose();
        if (diceEngine.renderer) diceEngine.renderer.dispose();
        diceEngine = null;
    }
}

function initDiceEngine(containerEl) {
    cleanupDiceEngine();
    if (typeof THREE === 'undefined') {
        containerEl.innerHTML = '<div class="board-idle"><p>3D 엔진을 불러오지 못했습니다.</p></div>';
        return;
    }

    const width = containerEl.clientWidth || 600;
    const height = containerEl.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F1F5F9');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 8.2, 6.4);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    containerEl.appendChild(renderer.domElement);

    // 금 재질 반사용 스튜디오 환경맵 (PMREM)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#DCE6F5');

    const topPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    topPanel.position.set(0, 8, 0);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    const warmPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 8),
        new THREE.MeshBasicMaterial({ color: 0xfff1cc, side: THREE.DoubleSide })
    );
    warmPanel.position.set(7, 4, 5);
    warmPanel.lookAt(0, 0, 0);
    envScene.add(warmPanel);

    const coolPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 8),
        new THREE.MeshBasicMaterial({ color: 0xc7dfff, side: THREE.DoubleSide })
    );
    coolPanel.position.set(-7, 3, -4);
    coolPanel.lookAt(0, 0, 0);
    envScene.add(coolPanel);

    const envTarget = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff8eb, 0.9);
    dirLight.position.set(4, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 25;
    dirLight.shadow.camera.left = -6;
    dirLight.shadow.camera.right = 6;
    dirLight.shadow.camera.top = 6;
    dirLight.shadow.camera.bottom = -6;
    scene.add(dirLight);

    // 은은한 반사 바닥판
    const floorGeo = new THREE.PlaneGeometry(DICE_ARENA_X * 2, DICE_ARENA_Z * 2);
    const floorMat = new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.35,
        metalness: 0.08
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const arenaEdgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(DICE_ARENA_X * 2, 0.04, DICE_ARENA_Z * 2));
    const arenaWire = new THREE.LineSegments(arenaEdgeGeo, new THREE.LineBasicMaterial({ color: '#CBD5E1' }));
    arenaWire.position.y = 0.02;
    scene.add(arenaWire);

    const { mesh: diceMesh, localNormals } = buildRoundedGoldOctahedron();
    scene.add(diceMesh);

    const localVertVecs = OCT_VERTS_LOCAL.map(v => new THREE.Vector3(v[0], v[1], v[2]));

    const state = {
        pos: new THREE.Vector3(0, DICE_REST_Y, 0),
        vel: new THREE.Vector3(0, 0, 0),
        quat: new THREE.Quaternion().setFromUnitVectors(localNormals[0].clone(), new THREE.Vector3(0, 1, 0)),
        angVel: new THREE.Vector3(0, 0, 0),
        isRolling: false,
        isSettling: false,
        rollTime: 0,
        targetQuat: new THREE.Quaternion(),
        targetFaceIdx: 0,
        lastBounceAt: 0
    };
    diceMesh.position.copy(state.pos);
    diceMesh.quaternion.copy(state.quat);

    const resizeObserver = new ResizeObserver(() => {
        const nw = containerEl.clientWidth;
        const nh = containerEl.clientHeight;
        if (!nw || !nh) return;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
    });
    resizeObserver.observe(containerEl);

    diceEngine = {
        scene,
        camera,
        renderer,
        envTarget,
        diceMesh,
        localVertVecs,
        localNormals,
        state,
        resizeObserver,
        rafId: null,
        lastTime: performance.now()
    };

    function stepPhysics(dt) {
        const s = diceEngine.state;
        if (!s.isRolling) return;

        // 2단계: 안착 스냅 (진동/무한 회전 원천 차단)
        if (s.isSettling) {
            s.quat.slerp(s.targetQuat, 0.24);
            s.pos.y += (DICE_REST_Y - s.pos.y) * 0.24;
            s.pos.x += Math.max(-DICE_ARENA_X + DICE_RADIUS, Math.min(DICE_ARENA_X - DICE_RADIUS, s.pos.x)) - s.pos.x;
            s.pos.z += Math.max(-DICE_ARENA_Z + DICE_RADIUS, Math.min(DICE_ARENA_Z - DICE_RADIUS, s.pos.z)) - s.pos.z;

            if (s.quat.angleTo(s.targetQuat) < 0.015 && Math.abs(s.pos.y - DICE_REST_Y) < 0.015) {
                s.quat.copy(s.targetQuat);
                s.pos.y = DICE_REST_Y;
                s.vel.set(0, 0, 0);
                s.angVel.set(0, 0, 0);
                s.isRolling = false;
                s.isSettling = false;
                onDiceSettled(OCT_FACES_DEF[s.targetFaceIdx].num);
            }
            return;
        }

        s.rollTime += dt;

        const subSteps = 4;
        const h = dt / subSteps;
        const gravity = -24.0;
        const mu = 0.54;

        for (let step = 0; step < subSteps; step++) {
            s.vel.y += gravity * h;
            s.pos.addScaledVector(s.vel, h);

            const wLen = s.angVel.length();
            if (wLen > 0.0001) {
                const axis = s.angVel.clone().divideScalar(wLen);
                const dq = new THREE.Quaternion().setFromAxisAngle(axis, wLen * h);
                s.quat.premultiply(dq).normalize();
            }

            // 6개 꼭짓점 충돌 검사
            for (let i = 0; i < localVertVecs.length; i++) {
                const pw = localVertVecs[i].clone().applyQuaternion(s.quat).add(s.pos);

                if (pw.y < 0) {
                    s.pos.y += -pw.y;
                    pw.y = 0;

                    const r = pw.clone().sub(s.pos);
                    const vc = s.vel.clone().add(new THREE.Vector3().crossVectors(s.angVel, r));
                    if (vc.y < 0) {
                        const n = new THREE.Vector3(0, 1, 0);
                        const rCrossN = new THREE.Vector3().crossVectors(r, n);
                        const denom = (1 / DICE_MASS) + rCrossN.lengthSq() / DICE_INERTIA;
                        // 미세 진동 방지를 위해 약한 충격은 탄성 0 처리
                        const eFloor = Math.abs(vc.y) < 1.1 ? 0 : 0.42;
                        const jn = -(1 + eFloor) * vc.y / denom;

                        s.vel.addScaledVector(n, jn / DICE_MASS);
                        s.angVel.addScaledVector(rCrossN, jn / DICE_INERTIA);

                        const vt = vc.clone().sub(n.clone().multiplyScalar(vc.y));
                        const vtLen = vt.length();
                        if (vtLen > 0.001) {
                            const tDir = vt.divideScalar(vtLen);
                            const rCrossT = new THREE.Vector3().crossVectors(r, tDir);
                            const denomT = (1 / DICE_MASS) + rCrossT.lengthSq() / DICE_INERTIA;
                            const jt = Math.min(vtLen / denomT, mu * jn);
                            s.vel.addScaledVector(tDir, -jt / DICE_MASS);
                            s.angVel.addScaledVector(rCrossT, -jt / DICE_INERTIA);
                        }

                        if (Math.abs(vc.y) > 2.0 && performance.now() - s.lastBounceAt > 80) {
                            s.lastBounceAt = performance.now();
                            playDiceBounceSound(Math.min(1, Math.abs(vc.y) / 10));
                        }
                    }
                }

                if (pw.x > DICE_ARENA_X || pw.x < -DICE_ARENA_X) {
                    const sign = pw.x > DICE_ARENA_X ? 1 : -1;
                    s.pos.x -= (pw.x - sign * DICE_ARENA_X);
                    if (s.vel.x * sign > 0) {
                        s.vel.x *= -0.55;
                        s.angVel.z += sign * s.vel.y * 0.2;
                    }
                }

                if (pw.z > DICE_ARENA_Z || pw.z < -DICE_ARENA_Z) {
                    const sign = pw.z > DICE_ARENA_Z ? 1 : -1;
                    s.pos.z -= (pw.z - sign * DICE_ARENA_Z);
                    if (s.vel.z * sign > 0) {
                        s.vel.z *= -0.55;
                        s.angVel.x -= sign * s.vel.y * 0.2;
                    }
                }
            }

            // 바닥에 가까워질수록 강한 감쇠로 깔끔히 정지 유도
            const linearDamp = s.pos.y < DICE_RADIUS * 1.1 ? 1.6 : 0.35;
            const angDamp = s.pos.y < DICE_RADIUS * 1.1 ? 2.8 : 0.8;
            s.vel.multiplyScalar(Math.max(0, 1 - linearDamp * h));
            s.angVel.multiplyScalar(Math.max(0, 1 - angDamp * h));
        }

        // 안착 조건 진입 (최소 0.5초 경과 + 속도/각속도 저하 또는 최대 4.2초 경과 시)
        const speedSq = s.vel.lengthSq();
        const angSq = s.angVel.lengthSq();
        if (s.rollTime > 0.5 && ((speedSq < 0.25 && angSq < 0.45 && s.pos.y < DICE_RADIUS * 1.05) || s.rollTime > 4.2)) {
            let bestIdx = 0;
            let bestDot = -Infinity;
            const up = new THREE.Vector3(0, 1, 0);
            for (let i = 0; i < localNormals.length; i++) {
                const wn = localNormals[i].clone().applyQuaternion(s.quat);
                const dot = wn.dot(up);
                if (dot > bestDot) {
                    bestDot = dot;
                    bestIdx = i;
                }
            }

            const currentTopNormal = localNormals[bestIdx].clone().applyQuaternion(s.quat);
            const alignQuat = new THREE.Quaternion().setFromUnitVectors(currentTopNormal, up);
            s.targetQuat.copy(alignQuat.multiply(s.quat).normalize());
            s.targetFaceIdx = bestIdx;
            s.isSettling = true;
        }
    }

    function animate(now) {
        if (!diceEngine) return;
        const dt = Math.min(0.033, Math.max(0.004, (now - diceEngine.lastTime) / 1000));
        diceEngine.lastTime = now;

        stepPhysics(dt);
        diceMesh.position.copy(diceEngine.state.pos);
        diceMesh.quaternion.copy(diceEngine.state.quat);
        renderer.render(scene, camera);
        diceEngine.rafId = requestAnimationFrame(animate);
    }

    diceEngine.rafId = requestAnimationFrame(animate);
}

function throwOctahedronDice(powerPct) {
    if (!diceEngine || diceEngine.state.isRolling) return;

    const s = diceEngine.state;
    const pNorm = Math.max(0.15, Math.min(1, powerPct / 100));

    // 힘(power) + 적당한 랜덤 값 결합
    const randVx = (Math.random() - 0.5) * 1.4;
    const randVz = (Math.random() - 0.5) * 2.2;
    const randSpin = () => (Math.random() - 0.5) * 5.0;

    s.pos.set(-2.6, 2.2 + pNorm * 1.2, (Math.random() - 0.5) * 0.6);
    s.vel.set(
        3.4 + pNorm * 6.4 + randVx,
        2.6 + pNorm * 4.2,
        randVz
    );
    s.angVel.set(
        4.5 + pNorm * 6.0 + randSpin(),
        (Math.random() - 0.5) * 9.0,
        -(7.0 + pNorm * 10.5) + randSpin()
    );
    s.quat.setFromEuler(new THREE.Euler(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
    ));
    s.isRolling = true;
    s.isSettling = false;
    s.rollTime = 0;
    diceLastResult = null;

    playDiceThrowSound();
    updateDiceControlsUI(true);
}

async function onDiceSettled(resultNum) {
    const hit = resultNum === selectedDiceTarget;
    diceLastResult = {
        target: selectedDiceTarget,
        result: resultNum,
        hit: hit,
        power: Math.round(dicePowerValue)
    };

    if (hit) {
        playWinSound();
        spawnVictoryConfetti(document.querySelector('.dice-canvas-box'));
    } else {
        playLoseSound();
    }

    updateDiceControlsUI(false);

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        const summary = `주사위: 예측 ${selectedDiceTarget} → ${resultNum} (${hit ? '적중' : '실패'} · 힘 ${Math.round(dicePowerValue)}%)`;
        recordActivity(summary);

        try {
            if (isFirebaseEnabled && db) {
                const statRef = db.ref('diceStats/' + toSafeKey(currentUser.username));
                await statRef.transaction(curr => {
                    const prev = curr || { name: currentUser.name || currentUser.username, username: currentUser.username, total: 0, wins: 0 };
                    return {
                        name: currentUser.name || currentUser.username,
                        username: currentUser.username,
                        total: (prev.total || 0) + 1,
                        wins: (prev.wins || 0) + (hit ? 1 : 0),
                        lastTarget: selectedDiceTarget,
                        lastResult: resultNum,
                        lastHit: hit,
                        lastAt: firebase.database.ServerValue.TIMESTAMP
                    };
                });
            } else {
                const stats = JSON.parse(localStorage.getItem('gameSiteDiceStats')) || {};
                const key = toSafeKey(currentUser.username);
                const prev = stats[key] || { name: currentUser.name || currentUser.username, username: currentUser.username, total: 0, wins: 0 };
                stats[key] = {
                    name: currentUser.name || currentUser.username,
                    username: currentUser.username,
                    total: (prev.total || 0) + 1,
                    wins: (prev.wins || 0) + (hit ? 1 : 0),
                    lastTarget: selectedDiceTarget,
                    lastResult: resultNum,
                    lastHit: hit,
                    lastAt: Date.now()
                };
                localStorage.setItem('gameSiteDiceStats', JSON.stringify(stats));
                diceStatsCache = stats;
            }
        } catch (err) {
            console.error('주사위 기록 저장 오류:', err);
        }
    }
}

function updateDiceControlsUI(isRolling) {
    document.querySelectorAll('.dice-num-btn').forEach(btn => {
        btn.disabled = isRolling;
        const n = Number(btn.getAttribute('data-num'));
        btn.classList.toggle('is-selected', n === selectedDiceTarget);
    });

    const throwBtn = document.getElementById('diceThrowBtn');
    const resultBanner = document.getElementById('diceOverlayResult');

    if (throwBtn) {
        throwBtn.disabled = isRolling;
        throwBtn.textContent = isRolling ? '굴러가는 중' : '눌러서 던지기';
    }

    if (resultBanner) {
        if (isRolling) {
            resultBanner.className = 'dice-overlay-result';
            resultBanner.innerHTML = `<span>목표: <strong>${selectedDiceTarget}</strong></span><span>힘 ${Math.round(dicePowerValue)}%</span>`;
            resultBanner.style.display = 'flex';
        } else if (diceLastResult) {
            resultBanner.className = diceLastResult.hit
                ? 'dice-overlay-result is-hit'
                : 'dice-overlay-result is-miss';
            resultBanner.innerHTML = `
                <span>목표 <strong>${diceLastResult.target}</strong> → 결과 <strong>${diceLastResult.result}</strong></span>
                <span class="result-tag ${diceLastResult.hit ? 'is-win' : 'is-lose'}">${diceLastResult.hit ? '적중' : '실패'}</span>
            `;
            resultBanner.style.display = 'flex';
        } else {
            resultBanner.className = 'dice-overlay-result';
            resultBanner.innerHTML = `<span>1~8 중 하나를 고르고 힘에 맞춰 던지세요</span><span>선택: <strong>${selectedDiceTarget}</strong></span>`;
            resultBanner.style.display = 'flex';
        }
    }
}

function renderDiceGameView() {
    gameStatusTagEl.style.display = 'inline-flex';
    gameStatusTagEl.textContent = '1인';
    gameStatusTagEl.classList.remove('is-live');
    backToGamesBtn.style.display = 'inline-flex';
    stageTitleEl.textContent = '주사위 던지기';

    gameBoardEl.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'dice-wrap';

    const canvasBox = document.createElement('div');
    canvasBox.className = 'dice-canvas-box';
    canvasBox.id = 'diceCanvasBox';

    const overlay = document.createElement('div');
    overlay.id = 'diceOverlayResult';
    overlay.className = 'dice-overlay-result';
    canvasBox.appendChild(overlay);
    wrap.appendChild(canvasBox);

    const controls = document.createElement('div');
    controls.className = 'dice-controls';

    const numRow = document.createElement('div');
    numRow.className = 'dice-num-row';
    for (let n = 1; n <= 8; n++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = n === selectedDiceTarget ? 'dice-num-btn is-selected' : 'dice-num-btn';
        btn.setAttribute('data-num', String(n));
        btn.textContent = String(n);
        btn.addEventListener('click', function() {
            if (diceEngine?.state.isRolling) return;
            selectedDiceTarget = n;
            diceLastResult = null;
            updateDiceControlsUI(false);
        });
        numRow.appendChild(btn);
    }
    controls.appendChild(numRow);

    const powerRow = document.createElement('div');
    powerRow.className = 'dice-power-row';

    const powerBox = document.createElement('div');
    powerBox.className = 'skill-box';
    powerBox.innerHTML = `
        <div class="skill-label"><span>던지는 힘</span><strong id="dicePowerText">${Math.round(dicePowerValue)}%</strong></div>
        <div class="power-track"><div id="dicePowerFill" class="power-fill" style="width: ${dicePowerValue}%;"></div></div>
    `;
    powerRow.appendChild(powerBox);

    const throwBtn = document.createElement('button');
    throwBtn.type = 'button';
    throwBtn.id = 'diceThrowBtn';
    throwBtn.className = 'btn-primary btn-dice-throw';
    throwBtn.textContent = '눌러서 던지기';
    powerRow.appendChild(throwBtn);

    controls.appendChild(powerRow);
    wrap.appendChild(controls);
    gameBoardEl.appendChild(wrap);

    function startCharge() {
        if (diceEngine?.state.isRolling || isChargingPower) return;
        isChargingPower = true;
        dicePowerValue = 15;
        powerChargeDir = 1;
        throwBtn.textContent = '놓으면 던짐';

        function loopCharge() {
            if (!isChargingPower) return;
            dicePowerValue += powerChargeDir * 2.3;
            if (dicePowerValue >= 100) {
                dicePowerValue = 100;
                powerChargeDir = -1;
            } else if (dicePowerValue <= 15) {
                dicePowerValue = 15;
                powerChargeDir = 1;
            }
            const fill = document.getElementById('dicePowerFill');
            const txt = document.getElementById('dicePowerText');
            if (fill) fill.style.width = `${dicePowerValue}%`;
            if (txt) txt.textContent = `${Math.round(dicePowerValue)}%`;
            powerChargeRaf = requestAnimationFrame(loopCharge);
        }
        powerChargeRaf = requestAnimationFrame(loopCharge);
    }

    function releaseCharge() {
        if (!isChargingPower) return;
        isChargingPower = false;
        if (powerChargeRaf) {
            cancelAnimationFrame(powerChargeRaf);
            powerChargeRaf = null;
        }
        throwOctahedronDice(dicePowerValue);
    }

    throwBtn.addEventListener('pointerdown', function(e) {
        e.preventDefault();
        startCharge();
    });
    window.addEventListener('pointerup', releaseCharge, { once: false });

    initDiceEngine(canvasBox);
    updateDiceControlsUI(false);
}

// =========================================================
// 관리자용 모니터링 & 디버깅 뷰
// =========================================================
function renderAdminMonitorView() {
    stageTitleEl.textContent = '모니터링 · 디버깅';
    gameStatusTagEl.style.display = 'inline-flex';
    gameStatusTagEl.textContent = '관리자';
    gameStatusTagEl.classList.remove('is-live');
    backToGamesBtn.style.display = 'inline-flex';

    const users = getUsers();
    const onlineSet = getOnlineUsernames();
    const game = activeGameCache;
    const ownerStatus = getOwnerStatusInfo();
    const wordSet = getWordSet();
    const diceEntries = Object.values(diceStatsCache || {});

    gameBoardEl.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'monitor-wrap';

    const wcCard = document.createElement('div');
    wcCard.className = 'monitor-card';
    const wcDesc = game && game.status === 'playing'
        ? `${escapeHtml(game.challenger?.name)} vs ${escapeHtml(game.owner?.name)} (${(game.history || []).filter(h => h.player !== 'system').length}단어)`
        : '없음';

    wcCard.innerHTML = `
        <div class="monitor-card-head">
            <h3>현황</h3>
            ${game && game.status === 'playing'
                ? '<button type="button" id="monitorForceResetBtn" class="btn-delete">초기화</button>'
                : ''}
        </div>
        <div class="monitor-grid">
            <div class="monitor-stat"><span>전체 계정</span><strong>${users.length}명</strong></div>
            <div class="monitor-stat"><span>접속 중</span><strong>${onlineSet.size}명</strong></div>
            <div class="monitor-stat"><span>김단우</span><strong>${ownerStatus.label}</strong></div>
            <div class="monitor-stat"><span>사이트</span><strong>${siteClosed ? '닫힘' : '열림'}</strong></div>
            <div class="monitor-stat"><span>단어 수</span><strong>${wordSet.size.toLocaleString()}개</strong></div>
            <div class="monitor-stat"><span>끝말잇기</span><strong>${wcDesc}</strong></div>
        </div>
    `;
    wrap.appendChild(wcCard);

    const diceCard = document.createElement('div');
    diceCard.className = 'monitor-card';
    diceCard.innerHTML = `
        <div class="monitor-card-head">
            <h3>주사위 기록</h3>
            <span style="font-size:11px; color:#64748B;">${diceEntries.length}명</span>
        </div>
        <ul class="monitor-list" id="monitorDiceList"></ul>
    `;
    wrap.appendChild(diceCard);

    const debugCard = document.createElement('div');
    debugCard.className = 'monitor-card';
    debugCard.innerHTML = `
        <div class="monitor-card-head">
            <h3>단어 검사</h3>
        </div>
        <form id="wordDebugForm" class="debug-form">
            <input type="text" id="debugWordInput" placeholder="단어 입력" autocomplete="off">
            <button type="submit" class="btn-primary btn-compact">확인</button>
        </form>
        <div id="debugResultText" class="debug-result"></div>
    `;
    wrap.appendChild(debugCard);

    gameBoardEl.appendChild(wrap);

    const diceListEl = document.getElementById('monitorDiceList');
    if (diceEntries.length === 0) {
        diceListEl.innerHTML = '<li><span style="color:#94A3B8;">기록 없음</span></li>';
    } else {
        diceEntries
            .sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0))
            .forEach(d => {
                const li = document.createElement('li');
                const hitLabel = d.lastHit ? '적중' : '실패';
                li.innerHTML = `
                    <span><strong>${escapeHtml(d.name)}</strong> · ${d.wins || 0}/${d.total || 0}회 적중</span>
                    <span style="color:#64748B;">최근 ${d.lastTarget} → ${d.lastResult} (${hitLabel})</span>
                `;
                diceListEl.appendChild(li);
            });
    }

    const forceResetBtn = document.getElementById('monitorForceResetBtn');
    if (forceResetBtn) {
        forceResetBtn.addEventListener('click', async function() {
            if (!confirm('진행 중인 끝말잇기를 종료할까요?')) return;
            await performGameReset();
            recordActivity('관리자 끝말잇기 초기화');
        });
    }

    const debugForm = document.getElementById('wordDebugForm');
    const debugInput = document.getElementById('debugWordInput');
    const debugResult = document.getElementById('debugResultText');
    debugForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const w = debugInput.value.trim();
        if (!w) return;
        const inDict = wordSet.has(w);
        const followUps = countAvailableFollowUpWords(w, {});
        const doubled = isDoubledWord(w);
        const lastChar = w[w.length - 1];
        const allowed = getAllowedStartChars(lastChar);
        debugResult.textContent =
            `'${w}' → 사전: ${inDict ? '있음' : '없음'} | 이을 단어(${allowed.join('/')}): ${followUps}개 | 반복단어: ${doubled ? '해당' : '아님'}`;
    });
}

// =========================================================
// 끝말잇기 게임 액션
// =========================================================
async function sendChallenge() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'user') return;

    playChallengeSound();

    const payload = {
        name: currentUser.name || currentUser.username,
        username: currentUser.username,
        requestedAt: isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now()
    };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/challenges/' + toSafeKey(currentUser.username)).set(payload);
        } else {
            challengesCache[toSafeKey(currentUser.username)] = payload;
            localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache));
            renderGameBoard();
        }
        recordActivity('끝말잇기 도전');
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function cancelChallenge(targetUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const safeKey = toSafeKey(targetUsername);
    const challenge = challengesCache[safeKey];
    const targetLabel = challenge ? challenge.name : targetUsername;

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/challenges/' + safeKey).remove();
        } else {
            delete challengesCache[safeKey];
            localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache));
            renderGameBoard();
        }
        if (currentUser?.role === 'owner') {
            recordActivity(`도전 거절: ${targetLabel}`);
        } else {
            recordActivity('끝말잇기 도전 취소');
        }
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function acceptChallenge(challengerUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    if (activeGameCache && activeGameCache.status === 'playing') {
        alert('이미 게임이 진행 중입니다.');
        return;
    }

    const safeKey = toSafeKey(challengerUsername);
    const challenge = challengesCache[safeKey];
    if (!challenge) return;

    const starterChar = pickStarterChar();
    if (!starterChar) {
        alert('단어 목록이 비어 있습니다.');
        return;
    }

    const newGame = {
        status: 'playing',
        challenger: {
            name: challenge.name,
            username: challenge.username
        },
        owner: {
            name: currentUser.name || currentUser.username,
            username: currentUser.username
        },
        turn: 'challenger',
        turnStartedAt: isFirebaseEnabled ? firebase.database.ServerValue.TIMESTAMP : Date.now(),
        lastWord: starterChar,
        usedWords: {},
        history: [
            {
                player: 'system',
                name: '제시어',
                word: starterChar
            }
        ],
        wrongStreaks: {
            challenger: 0,
            owner: 0
        },
        winner: null,
        endReason: null
    };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').set(newGame);
            await db.ref('wordchain/challenges/' + safeKey).remove();
        } else {
            activeGameCache = newGame;
            delete challengesCache[safeKey];
            localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
            localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache));
            processGameAudioTransitions();
            renderGameBoard();
        }
        recordActivity(`끝말잇기 시작 (${challenge.name} vs ${currentUser.name}, '${starterChar}')`);
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function submitWord(rawWord) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    if (!currentUser || !game || game.status !== 'playing') return;

    const myRole = currentUser.role === 'owner'
        ? 'owner'
        : (game.challenger?.username === currentUser.username ? 'challenger' : null);

    if (!myRole || game.turn !== myRole) return;

    const word = rawWord.trim();
    if (!word) return;

    const wordSet = getWordSet();
    const history = Array.isArray(game.history) ? game.history : [];
    const playedCount = history.filter(item => item.player !== 'system').length;
    const minProtectCount = wordSet.size >= 30 ? MIN_PROTECT_FOLLOWUP_WORDS : 1;
    let errorReason = '';

    if (!wordSet.has(word)) {
        errorReason = '없는 단어입니다.';
    } else if (game.lastWord) {
        const lastChar = game.lastWord[game.lastWord.length - 1];
        const allowedStarts = getAllowedStartChars(lastChar);
        if (!allowedStarts.includes(word[0])) {
            const label = allowedStarts.join(' 또는 ');
            errorReason = `'${label}'(으)로 시작해야 합니다.`;
        }
    }

    if (!errorReason && game.usedWords && game.usedWords[toSafeKey(word)]) {
        errorReason = '이미 나온 단어입니다.';
    }

    const followUpCount = !errorReason ? countAvailableFollowUpWords(word, game.usedWords) : 0;

    if (!errorReason && playedCount < HANBANG_PROTECT_WORDS && followUpCount < minProtectCount) {
        errorReason = `초반 10단어는 이을 단어가 ${minProtectCount}개 이상 있어야 합니다.`;
    }

    try {
        if (errorReason) {
            playWrongSound();

            const currentStreaks = game.wrongStreaks || { challenger: 0, owner: 0 };
            const nextWrong = (currentStreaks[myRole] || 0) + 1;
            const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';

            if (nextWrong >= MAX_WRONG_STREAK) {
                localGameError = '';
                pendingWrongAnim = false;
                if (isFirebaseEnabled && db) {
                    await db.ref('wordchain/activeGame').update({
                        [`wrongStreaks/${myRole}`]: nextWrong,
                        status: 'finished',
                        winner: opponentRole,
                        endReason: 'five_wrong'
                    });
                } else {
                    activeGameCache.wrongStreaks[myRole] = nextWrong;
                    activeGameCache.status = 'finished';
                    activeGameCache.winner = opponentRole;
                    activeGameCache.endReason = 'five_wrong';
                    localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
                    processGameAudioTransitions();
                    scheduleAutoCloseIfFinished();
                    renderGameBoard();
                }
                recordActivity(`끝말잇기 패배 (5회 연속 오답: '${word}')`);
            } else {
                localGameError = `${errorReason} (${nextWrong}/${MAX_WRONG_STREAK})`;
                pendingWrongAnim = true;
                if (isFirebaseEnabled && db) {
                    await db.ref('wordchain/activeGame/wrongStreaks/' + myRole).set(nextWrong);
                } else {
                    activeGameCache.wrongStreaks[myRole] = nextWrong;
                    localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
                    renderGameBoard();
                }
                recordActivity(`끝말잇기 오답: '${word}' (${nextWrong}/5)`);
            }
            return;
        }

        localGameError = '';
        pendingWrongAnim = false;
        const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';
        const nextHistory = [...history, {
            player: myRole,
            name: currentUser.name || currentUser.username,
            word: word
        }];

        const myWords = nextHistory
            .filter(item => item.player === myRole)
            .map(item => item.word);
        const endChar = word[word.length - 1];
        let sameEndStreak = 0;
        for (let i = myWords.length - 1; i >= 0; i--) {
            const w = myWords[i];
            if (w[w.length - 1] === endChar) {
                sameEndStreak++;
            } else {
                break;
            }
        }

        if (sameEndStreak >= SAME_END_FORFEIT_STREAK) {
            if (isFirebaseEnabled && db) {
                await db.ref('wordchain/activeGame').update({
                    lastWord: word,
                    [`usedWords/${toSafeKey(word)}`]: true,
                    history: nextHistory,
                    [`wrongStreaks/${myRole}`]: 0,
                    status: 'finished',
                    winner: opponentRole,
                    endReason: 'same_end_forfeit'
                });
            } else {
                activeGameCache.lastWord = word;
                if (!activeGameCache.usedWords) activeGameCache.usedWords = {};
                activeGameCache.usedWords[toSafeKey(word)] = true;
                activeGameCache.history = nextHistory;
                activeGameCache.wrongStreaks[myRole] = 0;
                activeGameCache.status = 'finished';
                activeGameCache.winner = opponentRole;
                activeGameCache.endReason = 'same_end_forfeit';
                localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
                processGameAudioTransitions();
                scheduleAutoCloseIfFinished();
                renderGameBoard();
            }
            recordActivity(`끝말잇기 강제 기권 (${SAME_END_FORFEIT_STREAK}회 연속 '${endChar}' 끝글자: '${word}')`);
            return;
        }

        const doubledCount = myWords.filter(w => isDoubledWord(w)).length;
        if (doubledCount >= DOUBLED_WORD_FORFEIT_COUNT) {
            if (isFirebaseEnabled && db) {
                await db.ref('wordchain/activeGame').update({
                    lastWord: word,
                    [`usedWords/${toSafeKey(word)}`]: true,
                    history: nextHistory,
                    [`wrongStreaks/${myRole}`]: 0,
                    status: 'finished',
                    winner: opponentRole,
                    endReason: 'doubled_forfeit'
                });
            } else {
                activeGameCache.lastWord = word;
                if (!activeGameCache.usedWords) activeGameCache.usedWords = {};
                activeGameCache.usedWords[toSafeKey(word)] = true;
                activeGameCache.history = nextHistory;
                activeGameCache.wrongStreaks[myRole] = 0;
                activeGameCache.status = 'finished';
                activeGameCache.winner = opponentRole;
                activeGameCache.endReason = 'doubled_forfeit';
                localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
                processGameAudioTransitions();
                scheduleAutoCloseIfFinished();
                renderGameBoard();
            }
            recordActivity(`끝말잇기 강제 기권 (반복 단어 ${DOUBLED_WORD_FORFEIT_COUNT}회 사용: '${word}')`);
            return;
        }

        if (playedCount >= HANBANG_PROTECT_WORDS && followUpCount === 0) {
            if (isFirebaseEnabled && db) {
                await db.ref('wordchain/activeGame').update({
                    lastWord: word,
                    [`usedWords/${toSafeKey(word)}`]: true,
                    history: nextHistory,
                    [`wrongStreaks/${myRole}`]: 0,
                    status: 'finished',
                    winner: myRole,
                    endReason: 'hanbang'
                });
            } else {
                activeGameCache.lastWord = word;
                if (!activeGameCache.usedWords) activeGameCache.usedWords = {};
                activeGameCache.usedWords[toSafeKey(word)] = true;
                activeGameCache.history = nextHistory;
                activeGameCache.wrongStreaks[myRole] = 0;
                activeGameCache.status = 'finished';
                activeGameCache.winner = myRole;
                activeGameCache.endReason = 'hanbang';
                localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
                processGameAudioTransitions();
                scheduleAutoCloseIfFinished();
                renderGameBoard();
            }
            recordActivity(`끝말잇기 한방단어 승리: '${word}'`);
            return;
        }

        const nextTurn = opponentRole;

        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').update({
                lastWord: word,
                [`usedWords/${toSafeKey(word)}`]: true,
                history: nextHistory,
                [`wrongStreaks/${myRole}`]: 0,
                turn: nextTurn,
                turnStartedAt: firebase.database.ServerValue.TIMESTAMP
            });
        } else {
            activeGameCache.lastWord = word;
            if (!activeGameCache.usedWords) activeGameCache.usedWords = {};
            activeGameCache.usedWords[toSafeKey(word)] = true;
            activeGameCache.history = nextHistory;
            activeGameCache.wrongStreaks[myRole] = 0;
            activeGameCache.turn = nextTurn;
            activeGameCache.turnStartedAt = Date.now();
            localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
            processGameAudioTransitions();
            renderGameBoard();
        }
        recordActivity(`끝말잇기 단어: '${word}'`);
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function forfeitGame() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    if (!currentUser || !game || game.status !== 'playing') return;

    const myRole = currentUser.role === 'owner'
        ? 'owner'
        : (game.challenger?.username === currentUser.username ? 'challenger' : null);

    if (!myRole) return;
    if (!confirm('기권할까요?')) return;

    const opponentRole = myRole === 'owner' ? 'challenger' : 'owner';
    localGameError = '';
    pendingWrongAnim = false;

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').update({
                status: 'finished',
                winner: opponentRole,
                endReason: 'forfeit'
            });
        } else {
            activeGameCache.status = 'finished';
            activeGameCache.winner = opponentRole;
            activeGameCache.endReason = 'forfeit';
            localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
            processGameAudioTransitions();
            scheduleAutoCloseIfFinished();
            renderGameBoard();
        }
        recordActivity('끝말잇기 기권');
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function forceForfeitChallenger() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    if (currentUser?.role !== 'owner' || !game || game.status !== 'playing') return;

    const targetName = game.challenger?.name || '상대방';
    if (!confirm(`${targetName}님을 강제 기권시킬까요?`)) return;

    localGameError = '';
    pendingWrongAnim = false;

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/activeGame').update({
                status: 'finished',
                winner: 'owner',
                endReason: 'forced_forfeit'
            });
        } else {
            activeGameCache.status = 'finished';
            activeGameCache.winner = 'owner';
            activeGameCache.endReason = 'forced_forfeit';
            localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
            processGameAudioTransitions();
            scheduleAutoCloseIfFinished();
            renderGameBoard();
        }
        recordActivity(`끝말잇기 강제 기권 (${targetName})`);
    } catch (err) {
        handleFirebaseError(err);
    }
}

function triggerTimeoutIfNeeded() {
    const game = activeGameCache;
    if (!game || game.status !== 'playing' || !game.turnStartedAt) return;

    const elapsed = getServerNow() - game.turnStartedAt;
    if (elapsed < TURN_LIMIT_MS) return;

    if (isFirebaseEnabled && db) {
        db.ref('wordchain/activeGame').transaction(function(current) {
            if (!current || current.status !== 'playing') return;
            if (getServerNow() - (current.turnStartedAt || 0) < TURN_LIMIT_MS) return;

            const loserRole = current.turn;
            current.status = 'finished';
            current.winner = loserRole === 'owner' ? 'challenger' : 'owner';
            current.endReason = 'timeout';
            return current;
        }, function(err, committed, snapshot) {
            if (committed) {
                const finished = snapshot.val();
                const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
                const loserName = finished.turn === 'owner' ? finished.owner?.name : finished.challenger?.name;
                if (currentUser && (currentUser.username === finished.owner?.username || currentUser.username === finished.challenger?.username)) {
                    recordActivity(`끝말잇기 시간 초과 (${loserName} 패배)`);
                }
            }
        });
    } else {
        const loserRole = game.turn;
        const loserName = loserRole === 'owner' ? game.owner?.name : game.challenger?.name;
        activeGameCache.status = 'finished';
        activeGameCache.winner = loserRole === 'owner' ? 'challenger' : 'owner';
        activeGameCache.endReason = 'timeout';
        localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
        processGameAudioTransitions();
        scheduleAutoCloseIfFinished();
        renderGameBoard();
        recordActivity(`끝말잇기 시간 초과 (${loserName} 패배)`);
    }
}

function updateTimerDisplay() {
    const game = activeGameCache;
    if (!game || game.status !== 'playing' || !game.turnStartedAt) return;

    const remainingMs = Math.max(0, TURN_LIMIT_MS - (getServerNow() - game.turnStartedAt));
    const sec = Math.ceil(remainingMs / 1000);
    const pct = (remainingMs / TURN_LIMIT_MS) * 100;

    const timerTextEl = document.getElementById('turnTimerText');
    const timerBarEl = document.getElementById('turnTimerBar');

    if (timerTextEl) {
        timerTextEl.textContent = `${sec}초`;
        timerTextEl.classList.toggle('is-urgent', sec <= 10);
    }
    if (timerBarEl) {
        timerBarEl.style.width = `${pct}%`;
    }

    if (sec <= 10 && sec >= 1 && sec !== lastTickSecond) {
        lastTickSecond = sec;
        playTickSound();
    }

    if (remainingMs <= 0) {
        triggerTimeoutIfNeeded();
    }
}

function renderGameBoard() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) {
        lastBoardSignature = '';
        return;
    }

    const isOwner = currentUser.role === 'owner';
    const isAdmin = currentUser.role === 'admin';
    const game = activeGameCache;
    const challengeList = Object.values(challengesCache || {});
    const ownerStatus = getOwnerStatusInfo();

    const isActiveParticipant = game && game.status === 'playing' &&
        (isOwner || game.challenger?.username === currentUser.username);
    if (isActiveParticipant) {
        currentGameView = 'wordchain';
    }

    updateOwnerStatusBadge();

    const signature = JSON.stringify({
        view: currentGameView,
        ownerLabel: currentGameView === 'wordchain' ? ownerStatus.label : 'hidden',
        user: currentUser.username,
        role: currentUser.role,
        game: game,
        challenges: isOwner ? challengeList : challengeList.filter(c => c.username === currentUser.username),
        diceStats: currentGameView === 'monitor' ? diceStatsCache : null,
        online: currentGameView === 'monitor' ? onlineCache : null,
        siteClosed: currentGameView === 'monitor' ? siteClosed : null
    });

    if (signature === lastBoardSignature) {
        if (pendingWrongAnim) {
            pendingWrongAnim = false;
            triggerWrongVisual();
        }
        return;
    }
    lastBoardSignature = signature;

    if (currentGameView !== 'dice') {
        cleanupDiceEngine();
    }

    // 1) 가로 3종 게임 선택 화면
    if (currentGameView === 'lobby') {
        stageTitleEl.textContent = '게임 선택';
        backToGamesBtn.style.display = 'none';
        gameStatusTagEl.style.display = 'none';
        gameBoardEl.innerHTML = '';

        const grid = document.createElement('div');
        grid.className = 'game-menu-grid';

        const wordChainBtn = document.createElement('button');
        wordChainBtn.type = 'button';
        wordChainBtn.className = 'game-option';
        const wcTitle = isAdmin ? '모니터링 · 디버깅' : '끝말잇기';
        const wcSub = isAdmin
            ? '실시간 현황 · 주사위 기록 · 단어 검사'
            : (isOwner && challengeList.length > 0 ? `도전 요청 ${challengeList.length}건` : '1:1 끝말잇기');
        wordChainBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">01</span>
                <span class="game-option-title">${wcTitle}</span>
                <span class="game-option-sub">${escapeHtml(wcSub)}</span>
            </div>
            <span class="game-option-badge">들어가기</span>
        `;
        wordChainBtn.addEventListener('click', function() {
            currentGameView = isAdmin ? 'monitor' : 'wordchain';
            lastBoardSignature = '';
            renderGameBoard();
        });
        grid.appendChild(wordChainBtn);

        const songBtn = document.createElement('button');
        songBtn.type = 'button';
        songBtn.className = 'game-option is-disabled';
        songBtn.disabled = true;
        songBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">02</span>
                <span class="game-option-title">노래 맞추기</span>
                <span class="game-option-sub">마추기아이오 방식</span>
            </div>
            <span class="game-option-badge">준비 중</span>
        `;
        grid.appendChild(songBtn);

        const diceBtn = document.createElement('button');
        diceBtn.type = 'button';
        diceBtn.className = 'game-option';
        diceBtn.innerHTML = `
            <div class="game-option-info">
                <span class="game-option-num">03</span>
                <span class="game-option-title">주사위 던지기</span>
                <span class="game-option-sub">1~8 숫자 맞히기</span>
            </div>
            <span class="game-option-badge">들어가기</span>
        `;
        diceBtn.addEventListener('click', function() {
            currentGameView = 'dice';
            diceLastResult = null;
            lastBoardSignature = '';
            setBgmMode('game');
            renderGameBoard();
        });
        grid.appendChild(diceBtn);

        gameBoardEl.appendChild(grid);
        return;
    }

    // 2) 관리자 모니터링 & 디버깅 뷰
    if (currentGameView === 'monitor') {
        renderAdminMonitorView();
        return;
    }

    // 3) 3D 주사위 던지기 뷰
    if (currentGameView === 'dice') {
        renderDiceGameView();
        return;
    }

    // 4) 끝말잇기 전용 화면
    stageTitleEl.textContent = '끝말잇기';
    gameStatusTagEl.style.display = 'inline-flex';
    backToGamesBtn.style.display = isActiveParticipant ? 'none' : 'inline-flex';

    if (game && (game.status === 'playing' || game.status === 'finished')) {
        const isPlaying = game.status === 'playing';
        gameStatusTagEl.textContent = isPlaying ? '진행 중' : '종료';
        gameStatusTagEl.classList.toggle('is-live', isPlaying);

        const myRole = isOwner
            ? 'owner'
            : (game.challenger?.username === currentUser.username ? 'challenger' : null);

        const isMyTurn = isPlaying && myRole === game.turn;
        const cWrong = game.wrongStreaks?.challenger || 0;
        const oWrong = game.wrongStreaks?.owner || 0;
        const history = Array.isArray(game.history) ? game.history : [];
        const playedCount = history.filter(item => item.player !== 'system').length;

        let nextCharText = '';
        if (game.lastWord) {
            const lastChar = game.lastWord[game.lastWord.length - 1];
            const allowed = getAllowedStartChars(lastChar);
            nextCharText = allowed.length > 1
                ? `'${allowed[0]}' (두음법칙 '${allowed.slice(1).join("', '")}')`
                : `'${allowed[0]}'`;
        }

        let bannerText = '';
        if (isPlaying) {
            if (isMyTurn) {
                bannerText = `내 차례 · 시작 글자: <span class="next-char-badge">${nextCharText}</span>`;
            } else {
                const turnOwnerName = game.turn === 'owner' ? game.owner.name : game.challenger.name;
                bannerText = `${turnOwnerName} 차례 · 다음 글자: <span class="next-char-badge">${nextCharText}</span>`;
            }
        }

        const ruleRightHtml = playedCount < HANBANG_PROTECT_WORDS
            ? `<span class="hanbang-notice">한방 금지 (${playedCount}/${HANBANG_PROTECT_WORDS})</span>`
            : `<span>${playedCount}단어</span>`;

        const reasonMap = {
            timeout: '시간 초과',
            forfeit: '기권',
            five_wrong: '5회 연속 오답',
            hanbang: '한방단어',
            forced_forfeit: '오너 강제 기권',
            same_end_forfeit: '5회 연속 같은 끝글자',
            doubled_forfeit: '반복 단어 3회 이상'
        };
        const winnerName = game.winner === 'owner' ? game.owner?.name : game.challenger?.name;

        gameBoardEl.innerHTML = '';

        const wrap = document.createElement('div');
        const isDefeatWrap = !isPlaying && myRole && game.winner !== myRole;
        wrap.className = isDefeatWrap ? 'match-wrap is-defeat-wrap' : 'match-wrap';

        const scoreboard = document.createElement('div');
        scoreboard.className = 'match-scoreboard';
        scoreboard.innerHTML = `
            <div class="player-card ${isPlaying && game.turn === 'challenger' ? 'is-turn' : ''}">
                <span class="player-card-name">${escapeHtml(game.challenger?.name || '')}</span>
                <span class="player-card-meta">오답 ${cWrong} / ${MAX_WRONG_STREAK}</span>
            </div>
            <div class="timer-center">
                <div id="turnTimerText" class="timer-value">${isPlaying ? '30초' : '종료'}</div>
                <div class="timer-bar-track">
                    <div id="turnTimerBar" class="timer-bar-fill" style="width: ${isPlaying ? '100%' : '0%'};"></div>
                </div>
            </div>
            <div class="player-card is-right ${isPlaying && game.turn === 'owner' ? 'is-turn' : ''}">
                <span class="player-card-name">${escapeHtml(game.owner?.name || '')}</span>
                <span class="player-card-meta">오답 ${oWrong} / ${MAX_WRONG_STREAK}</span>
            </div>
        `;
        wrap.appendChild(scoreboard);

        if (isPlaying) {
            const banner = document.createElement('div');
            banner.className = 'turn-banner';
            banner.innerHTML = `<span>${bannerText}</span>${ruleRightHtml}`;
            wrap.appendChild(banner);
        } else {
            const resultBanner = document.createElement('div');
            const isMyWin = myRole && game.winner === myRole;
            resultBanner.className = isMyWin
                ? 'result-banner is-victory'
                : (myRole ? 'result-banner is-defeat' : 'result-banner');

            const resultText = document.createElement('div');
            resultText.className = 'result-text';

            const tagText = isMyWin ? '승리' : (myRole ? '패배' : '종료');
            const tagClass = isMyWin ? 'result-tag is-win' : 'result-tag is-lose';

            resultText.innerHTML = `
                <div class="result-headline">
                    <strong>${escapeHtml(winnerName || '')} 승리</strong>
                    ${myRole ? `<span class="${tagClass}">${tagText}</span>` : ''}
                </div>
                <span>${reasonMap[game.endReason] || '종료'} · ${playedCount}단어 (잠시 후 종료)</span>
            `;
            resultBanner.appendChild(resultText);

            if (isOwner) {
                const closeBtn = document.createElement('button');
                closeBtn.type = 'button';
                closeBtn.className = 'btn-primary btn-compact';
                closeBtn.textContent = '종료';
                closeBtn.addEventListener('click', performGameReset);
                resultBanner.appendChild(closeBtn);
            }
            wrap.appendChild(resultBanner);

            if (isMyWin) {
                setTimeout(() => spawnVictoryConfetti(gameBoardEl), 40);
            }
        }

        const historyBox = document.createElement('div');
        historyBox.className = 'chat-history';

        history.forEach(item => {
            if (item.player === 'system') {
                const allowed = getAllowedStartChars(item.word);
                const sysText = allowed.length > 1
                    ? `제시어 <strong>'${escapeHtml(item.word)}'</strong> (두음법칙 '${escapeHtml(allowed.slice(1).join("', '"))}')`
                    : `제시어 <strong>'${escapeHtml(item.word)}'</strong>`;
                const sysDiv = document.createElement('div');
                sysDiv.className = 'chat-system';
                sysDiv.innerHTML = sysText;
                historyBox.appendChild(sysDiv);
                return;
            }

            const isMine = myRole
                ? item.player === myRole
                : item.player === 'owner';

            const row = document.createElement('div');
            row.className = isMine ? 'chat-row is-mine' : 'chat-row is-other';

            if (!isMine) {
                const sender = document.createElement('span');
                sender.className = 'chat-sender';
                sender.textContent = item.name;
                row.appendChild(sender);
            }

            const bubble = document.createElement('div');
            bubble.className = 'chat-bubble';
            bubble.textContent = item.word;
            row.appendChild(bubble);

            historyBox.appendChild(row);
        });

        wrap.appendChild(historyBox);

        if (isPlaying && myRole) {
            const inputArea = document.createElement('div');
            inputArea.className = 'word-input-area';

            const form = document.createElement('form');
            form.className = 'word-form';

            const input = document.createElement('input');
            input.type = 'text';
            input.id = 'wordInput';
            input.autocomplete = 'off';
            input.placeholder = isMyTurn ? '단어 입력' : '상대 차례';
            input.disabled = !isMyTurn;

            const submitBtn = document.createElement('button');
            submitBtn.type = 'submit';
            submitBtn.className = 'btn-primary btn-compact';
            submitBtn.textContent = '전송';
            submitBtn.disabled = !isMyTurn;

            const forfeitBtn = document.createElement('button');
            forfeitBtn.type = 'button';
            forfeitBtn.className = 'btn-forfeit';
            forfeitBtn.textContent = '기권';
            forfeitBtn.addEventListener('click', forfeitGame);

            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const val = input.value;
                input.value = '';
                submitWord(val);
            });

            form.appendChild(input);
            form.appendChild(submitBtn);
            form.appendChild(forfeitBtn);

            if (isOwner) {
                const forceBtn = document.createElement('button');
                forceBtn.type = 'button';
                forceBtn.className = 'btn-force-forfeit';
                forceBtn.textContent = '강제 기권';
                forceBtn.addEventListener('click', forceForfeitChallenger);
                form.appendChild(forceBtn);
            }

            const errP = document.createElement('p');
            errP.id = 'gameErrorMsg';
            errP.className = 'game-error';
            errP.textContent = isMyTurn ? localGameError : '';

            inputArea.appendChild(form);
            inputArea.appendChild(errP);
            wrap.appendChild(inputArea);

            gameBoardEl.appendChild(wrap);
            if (isMyTurn) {
                setTimeout(() => input.focus(), 0);
            }
            if (pendingWrongAnim) {
                pendingWrongAnim = false;
                requestAnimationFrame(triggerWrongVisual);
            }
        } else {
            gameBoardEl.appendChild(wrap);
        }

        historyBox.scrollTop = historyBox.scrollHeight;
        if (isPlaying) updateTimerDisplay();
        return;
    }

    gameStatusTagEl.textContent = '대기 중';
    gameStatusTagEl.classList.remove('is-live');
    gameBoardEl.innerHTML = '';

    if (isOwner) {
        if (challengeList.length === 0) {
            gameBoardEl.innerHTML = `
                <div class="board-idle">
                    <p>도전 요청 대기 중</p>
                </div>
            `;
        } else {
            const box = document.createElement('div');
            box.className = 'challenge-box';

            const title = document.createElement('div');
            title.className = 'challenge-title';
            title.textContent = `도전 요청 (${challengeList.length}건)`;
            box.appendChild(title);

            const ul = document.createElement('ul');
            ul.className = 'challenge-list';

            challengeList.forEach(c => {
                const li = document.createElement('li');

                const nameSpan = document.createElement('span');
                nameSpan.innerHTML = `<strong>${escapeHtml(c.name)}</strong>`;

                const actions = document.createElement('div');
                actions.className = 'challenge-actions';

                const acceptBtn = document.createElement('button');
                acceptBtn.type = 'button';
                acceptBtn.className = 'btn-accept';
                acceptBtn.textContent = '수락';
                acceptBtn.addEventListener('click', () => acceptChallenge(c.username));

                const rejectBtn = document.createElement('button');
                rejectBtn.type = 'button';
                rejectBtn.className = 'btn-reject';
                rejectBtn.textContent = '거절';
                rejectBtn.addEventListener('click', () => cancelChallenge(c.username));

                actions.appendChild(acceptBtn);
                actions.appendChild(rejectBtn);

                li.appendChild(nameSpan);
                li.appendChild(actions);
                ul.appendChild(li);
            });

            box.appendChild(ul);
            gameBoardEl.appendChild(box);
        }
    } else if (isAdmin) {
        renderAdminMonitorView();
    } else {
        const myChallenge = challengesCache[toSafeKey(currentUser.username)];
        const idle = document.createElement('div');
        idle.className = 'board-idle';

        if (myChallenge) {
            const msg = document.createElement('p');
            msg.textContent = '수락 대기 중';

            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'btn-outline';
            cancelBtn.textContent = '취소';
            cancelBtn.addEventListener('click', () => cancelChallenge(currentUser.username));

            idle.appendChild(msg);
            idle.appendChild(cancelBtn);
        } else {
            const msg = document.createElement('p');
            msg.textContent = `김단우 (${ownerStatus.label})`;

            const challengeBtn = document.createElement('button');
            challengeBtn.type = 'button';
            challengeBtn.className = 'btn-primary';
            challengeBtn.textContent = '도전하기';
            challengeBtn.addEventListener('click', sendChallenge);

            idle.appendChild(msg);
            idle.appendChild(challengeBtn);
        }

        gameBoardEl.appendChild(idle);
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// =========================================================
// 로그인 / 계정 관리 UI
// =========================================================
function updateScreen() {
    let currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (currentUser && isUsersLoaded) {
        const users = getUsers();
        const validUser = users.find(u => u.username === currentUser.username);
        if (!validUser) {
            sessionStorage.removeItem('currentUser');
            removeOwnPresence();
            currentUser = null;
        } else {
            currentUser.mustChangePassword = validUser.mustChangePassword === true;
        }
    }

    if (siteClosed && currentUser && currentUser.role === 'user') {
        sessionStorage.removeItem('currentUser');
        removeOwnPresence();
        currentUser = null;
    }

    if (currentUser) {
        loginView.style.display = 'none';
        mainView.style.display = 'block';

        userDisplay.textContent = currentUser.name || currentUser.username;

        if (siteLockBtn) {
            siteLockBtn.style.display = currentUser.role === 'owner' ? 'inline-flex' : 'none';
        }

        if (currentUser.role === 'admin' || currentUser.role === 'owner') {
            adminPanel.style.display = 'block';
            updateAdminFormFields();

            if (isFirebaseEnabled) {
                attachStaffMonitoringListeners();
            }

            renderUserList();
            renderActivityLogs();
        } else {
            detachStaffMonitoringListeners();
            adminPanel.style.display = 'none';
        }

        applySiteClosedState();
        syncPresence();
        updateOwnerStatusBadge();
        scheduleAutoCloseIfFinished();
        renderGameBoard();

        if (currentUser.mustChangePassword) {
            showPasswordModal('forced');
        }
    } else {
        cleanupDiceEngine();
        clearAllRevealedCreds();
        detachStaffMonitoringListeners();
        removeOwnPresence();
        setBgmMode('lobby');
        currentGameView = 'lobby';
        loginView.style.display = 'flex';
        mainView.style.display = 'none';
        passwordModal.style.display = 'none';
        lastBoardSignature = '';

        userLoginSection.style.display = 'block';
        adminLoginSection.style.display = 'none';
        showAdminLoginBtn.style.display = 'block';
        userLoginForm.reset();
        adminLoginForm.reset();
        resetAllPasswordToggles();
        userErrorMessage.textContent = '';
        errorMessage.textContent = '';
        applySiteClosedState();
    }
}

setInterval(updateTimerDisplay, 250);

if (isFirebaseEnabled) {
    updateScreen();
    initFirebase();
} else {
    initLocalUsers().then(() => {
        loadLocalData();
        processGameAudioTransitions();
        processChallengeAudioTransitions();
        updateScreen();
    });
    setInterval(syncPresence, 3000);
    window.addEventListener('beforeunload', removeOwnPresence);
    window.addEventListener('pagehide', removeOwnPresence);
    window.addEventListener('storage', function(e) {
        if (e.key === 'gameSiteOnline' || e.key === 'gameSiteUserStats' || e.key === 'gameSiteActivityLogs' || e.key === 'gameSiteDiceStats') {
            loadLocalData();
            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            if (currentUser?.role === 'owner' || currentUser?.role === 'admin') {
                renderUserList();
                renderActivityLogs();
                if (currentGameView === 'monitor') renderGameBoard();
            }
        }
        if (e.key === 'gameSiteOwnerPresence') {
            loadLocalData();
            updateOwnerStatusBadge();
            renderGameBoard();
        }
        if (e.key === 'gameSiteClosed') {
            loadLocalData();
            applySiteClosedState();
        }
        if (e.key === 'gameSiteUsers') {
            updateScreen();
        }
        if (e.key === 'gameSiteWordChainActive' || e.key === 'gameSiteWordChainChallenges') {
            loadLocalData();
            processGameAudioTransitions();
            processChallengeAudioTransitions();
            scheduleAutoCloseIfFinished();
            renderGameBoard();
        }
    });
}

showAdminLoginBtn.addEventListener('click', function() {
    userLoginSection.style.display = 'none';
    adminLoginSection.style.display = 'block';
    showAdminLoginBtn.style.display = 'none';
    userErrorMessage.textContent = '';
    errorMessage.textContent = '';
    resetAllPasswordToggles();
});

backToUserBtn.addEventListener('click', function() {
    adminLoginSection.style.display = 'none';
    userLoginSection.style.display = 'block';
    showAdminLoginBtn.style.display = 'block';
    adminLoginForm.reset();
    userErrorMessage.textContent = '';
    errorMessage.textContent = '';
    resetAllPasswordToggles();
});

async function ensureUsersLoaded() {
    if (isUsersLoaded || !isFirebaseEnabled || !db) return;
    const snap = await db.ref('users').once('value');
    usersCache = Object.values(snap.val() || {});
    isUsersLoaded = true;
}

userLoginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (siteClosed) {
        playWrongSound();
        userErrorMessage.textContent = '사이트가 닫혀 있습니다.';
        return;
    }

    const guestName = document.getElementById('guestName').value.trim();
    const guestPassword = document.getElementById('userPassword').value;

    if (!guestName) return;

    await ensureUsersLoaded();
    const users = getUsers();
    const foundUser = users.find(u => (u.username === guestName || u.name === guestName));

    if (!foundUser) {
        playWrongSound();
        userErrorMessage.textContent = '등록되지 않은 이름입니다.';
        return;
    }

    if (foundUser.role === 'admin' || foundUser.role === 'owner') {
        playWrongSound();
        userErrorMessage.textContent = '관리자 로그인을 이용해 주세요.';
        return;
    }

    const inputHash = await hashPassword(foundUser.username, guestPassword);
    const defaultHash = await hashPassword(foundUser.username, 'ld1234');
    if (inputHash !== foundUser.password) {
        playWrongSound();
        userErrorMessage.textContent = '비밀번호가 맞지 않습니다.';
        return;
    }

    playLoginSound();
    const sessionData = {
        name: foundUser.name || foundUser.username,
        username: foundUser.username,
        role: foundUser.role,
        mustChangePassword: foundUser.mustChangePassword ?? (foundUser.password === defaultHash)
    };

    sessionStorage.setItem('currentUser', JSON.stringify(sessionData));
    currentGameView = 'lobby';
    await recordActivity('로그인', sessionData);
    updateScreen();
});

adminLoginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('adminUsername').value.trim();
    const passwordInput = document.getElementById('adminPassword').value;

    await ensureUsersLoaded();
    const users = getUsers();
    const foundAdmin = users.find(
        u => u.username === usernameInput && (u.role === 'admin' || u.role === 'owner')
    );

    if (!foundAdmin) {
        playWrongSound();
        errorMessage.textContent = '아이디 또는 비밀번호가 맞지 않습니다.';
        return;
    }

    const inputHash = await hashPassword(foundAdmin.username, passwordInput);
    if (inputHash === foundAdmin.password) {
        playLoginSound();
        const sessionData = {
            name: foundAdmin.name || foundAdmin.username,
            username: foundAdmin.username,
            role: foundAdmin.role,
            mustChangePassword: false
        };
        sessionStorage.setItem('currentUser', JSON.stringify(sessionData));
        currentGameView = 'lobby';
        await recordActivity('관리자 로그인', sessionData);
        updateScreen();
    } else {
        playWrongSound();
        errorMessage.textContent = '아이디 또는 비밀번호가 맞지 않습니다.';
    }
});

logoutBtn.addEventListener('click', async function() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        await recordActivity('나가기', currentUser);
    }
    cleanupDiceEngine();
    clearAllRevealedCreds();
    sessionStorage.removeItem('currentUser');
    removeOwnPresence();
    updateScreen();
});

function updateAdminFormFields() {
    if (newRoleSelect.value === 'user') {
        newDisplayNameInput.style.display = 'none';
        newDisplayNameInput.required = false;
        newDisplayNameInput.value = '';
        newUsernameInput.placeholder = '이름';
        newPasswordWrap.style.display = 'none';
        newPasswordInput.required = false;
        newPasswordInput.value = '';
    } else {
        newDisplayNameInput.style.display = 'block';
        newDisplayNameInput.required = true;
        newUsernameInput.placeholder = '아이디';
        newPasswordWrap.style.display = 'block';
        newPasswordInput.required = true;
    }
}

newRoleSelect.addEventListener('change', updateAdminFormFields);

createAccountForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const newRole = newRoleSelect.value;
    const newUsername = newUsernameInput.value.trim();
    const newName = newRole === 'user' ? newUsername : newDisplayNameInput.value.trim();
    const rawPw = newRole === 'user' ? 'ld1234' : newPasswordInput.value;

    const users = getUsers();

    if (users.some(u => u.username === newUsername)) {
        playWrongSound();
        alert('이미 있는 이름 또는 아이디입니다.');
        return;
    }

    const hashedPw = await hashPassword(newUsername, rawPw);
    const newUserObj = {
        name: newName,
        username: newUsername,
        password: hashedPw,
        ownerView: encodeOwnerView(rawPw),
        role: newRole,
        mustChangePassword: newRole === 'user'
    };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(newUsername)).set(newUserObj);
        } else {
            users.push(newUserObj);
            localStorage.setItem('gameSiteUsers', JSON.stringify(users));
            renderUserList();
        }

        await recordActivity(`계정 추가: ${newName}`);
        createAccountForm.reset();
        resetAllPasswordToggles();
        updateAdminFormFields();
        alert(newRole === 'user' ? `${newName} 추가됨 (기본 비번: ld1234)` : `${newName} 추가됨`);
    } catch (err) {
        handleFirebaseError(err);
    }
});

async function resetUserPassword(targetUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;

    const users = getUsers();
    const target = users.find(u => u.username === targetUsername);
    if (!target) return;

    const label = target.name || target.username;
    if (!confirm(`${label} 비밀번호를 ld1234로 초기화할까요?`)) return;

    const resetHash = await hashPassword(target.username, 'ld1234');
    const resetView = encodeOwnerView('ld1234');

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(target.username)).update({
                password: resetHash,
                ownerView: resetView,
                mustChangePassword: true
            });
        } else {
            target.password = resetHash;
            target.ownerView = resetView;
            target.mustChangePassword = true;
            localStorage.setItem('gameSiteUsers', JSON.stringify(users));
            renderUserList();
        }
        recordActivity(`비번 초기화: ${label}`);
        alert(`${label} 비밀번호가 ld1234로 초기화되었습니다.`);
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function deleteUser(targetUsername) {
    const users = getUsers();
    const target = users.find(u => u.username === targetUsername);
    const displayLabel = target ? (target.name || target.username) : targetUsername;

    if (!confirm(`${displayLabel} 계정을 삭제할까요?`)) {
        return;
    }

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(targetUsername)).remove();

            const onlineSnap = await db.ref('online').once('value');
            const onlineData = onlineSnap.val() || {};
            const updates = {};
            Object.keys(onlineData).forEach(tabId => {
                if (onlineData[tabId].username === targetUsername) {
                    updates['online/' + tabId] = null;
                }
            });
            if (Object.keys(updates).length > 0) {
                await db.ref().update(updates);
            }
        } else {
            const updated = users.filter(u => u.username !== targetUsername);
            localStorage.setItem('gameSiteUsers', JSON.stringify(updated));

            const onlineMap = getLocalOnlineMap('gameSiteOnline');
            Object.keys(onlineMap).forEach(tabId => {
                if (onlineMap[tabId].username === targetUsername) {
                    delete onlineMap[tabId];
                }
            });
            localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));

            renderUserList();
        }
        recordActivity(`계정 삭제: ${displayLabel}`);
    } catch (err) {
        handleFirebaseError(err);
    }
}

function renderUserList() {
    const users = getUsers();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';
    const isStaff = isOwner || currentUser?.role === 'admin';
    const onlineSet = isStaff ? getOnlineUsernames() : new Set();
    const now = Date.now();

    userListEl.innerHTML = '';

    const roleOrder = { owner: 0, admin: 1, user: 2 };
    const sortedUsers = [...users].sort((a, b) => (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2));

    sortedUsers.forEach(user => {
        const li = document.createElement('li');

        const infoDiv = document.createElement('div');
        infoDiv.className = 'user-meta';

        const nameStrong = document.createElement('strong');
        nameStrong.textContent = user.name || user.username;
        infoDiv.appendChild(nameStrong);

        if (isStaff && onlineSet.has(user.username)) {
            const onlineBadge = document.createElement('span');
            onlineBadge.className = 'online-badge';

            const dot = document.createElement('span');
            dot.className = 'online-dot';

            const label = document.createElement('span');
            label.textContent = '접속 중';

            onlineBadge.appendChild(dot);
            onlineBadge.appendChild(label);
            infoDiv.appendChild(onlineBadge);
        }

        const isRevealed = isOwner && (revealedCredUntil.get(user.username) || 0) > now;
        if (isRevealed) {
            const plainPw = decodeOwnerView(user.ownerView) || '확인 불가';
            const credSpan = document.createElement('span');
            credSpan.className = 'pw-text';
            credSpan.textContent = `· ${user.username} / ${plainPw}`;
            infoDiv.appendChild(credSpan);
        }

        if (user.role === 'owner' || user.role === 'admin') {
            const roleTag = document.createElement('span');
            roleTag.className = user.role === 'owner' ? 'role-tag role-tag-owner' : 'role-tag';
            roleTag.textContent = user.role === 'owner' ? '오너' : '관리자';
            infoDiv.appendChild(roleTag);
        }

        li.appendChild(infoDiv);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'user-actions';

        if (isOwner) {
            const revealBtn = document.createElement('button');
            revealBtn.type = 'button';
            revealBtn.className = isRevealed ? 'btn-reveal is-revealed' : 'btn-reveal';
            revealBtn.textContent = isRevealed ? '숨김' : '보기';
            revealBtn.addEventListener('click', function() {
                toggleRevealUserCred(user.username);
            });
            actionsDiv.appendChild(revealBtn);

            if (user.role !== 'owner') {
                const resetBtn = document.createElement('button');
                resetBtn.type = 'button';
                resetBtn.className = 'btn-reveal';
                resetBtn.textContent = '초기화';
                resetBtn.addEventListener('click', function() {
                    resetUserPassword(user.username);
                });
                actionsDiv.appendChild(resetBtn);
            }
        }

        const canDelete =
            user.role !== 'owner' &&
            user.username !== currentUser?.username &&
            (isOwner || user.role === 'user');

        if (canDelete) {
            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.className = 'btn-delete';
            deleteBtn.textContent = '삭제';
            deleteBtn.addEventListener('click', function() {
                deleteUser(user.username);
            });
            actionsDiv.appendChild(deleteBtn);
        }

        if (actionsDiv.children.length > 0) {
            li.appendChild(actionsDiv);
        }

        userListEl.appendChild(li);
    });
}

function renderActivityLogs() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || (currentUser.role !== 'owner' && currentUser.role !== 'admin')) return;

    const users = getUsers();
    const onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap('gameSiteOnline');

    const prevFilter = logUserFilter.value || 'ALL';
    logUserFilter.innerHTML = '<option value="ALL">전체</option>';
    const roleOrder = { owner: 0, admin: 1, user: 2 };
    const sortedUsers = [...users].sort((a, b) => (roleOrder[a.role] ?? 2) - (roleOrder[b.role] ?? 2));
    sortedUsers.forEach(u => {
        const opt = document.createElement('option');
        opt.value = u.username;
        opt.textContent = u.name || u.username;
        logUserFilter.appendChild(opt);
    });
    if ([...logUserFilter.options].some(o => o.value === prevFilter)) {
        logUserFilter.value = prevFilter;
    }

    const filterVal = logUserFilter.value;

    userStatsListEl.innerHTML = '';
    const onlineByUser = {};
    Object.values(onlineMap).forEach(entry => {
        if (entry && entry.username) {
            onlineByUser[entry.username] = entry;
        }
    });

    sortedUsers
        .filter(u => filterVal === 'ALL' || u.username === filterVal)
        .forEach(u => {
            const stat = userStatsCache[toSafeKey(u.username)] || {};
            const liveEntry = onlineByUser[u.username];
            const isOnline = Boolean(liveEntry);
            const ipText = liveEntry?.ip || stat.ip || '-';
            const timeText = stat.lastSeenAt ? formatTime(stat.lastSeenAt) : '-';

            const li = document.createElement('li');
            li.innerHTML = `
                <div class="stats-left">
                    <strong>${escapeHtml(u.name || u.username)}</strong>
                    ${isOnline
                        ? '<span class="online-badge"><span class="online-dot"></span>접속 중</span>'
                        : '<span class="status-pill-off">오프라인</span>'}
                </div>
                <div class="stats-right">
                    <div>${escapeHtml(ipText)}</div>
                    <div>${escapeHtml(timeText)}</div>
                </div>
            `;
            userStatsListEl.appendChild(li);
        });

    activityLogListEl.innerHTML = '';
    const filteredLogs = [...activityLogsCache]
        .filter(log => log && (filterVal === 'ALL' || log.username === filterVal))
        .reverse();

    if (filteredLogs.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.innerHTML = `<span style="color:#94A3B8;">기록 없음</span>`;
        activityLogListEl.appendChild(emptyLi);
        return;
    }

    filteredLogs.forEach(log => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="activity-top">
                <strong>${escapeHtml(log.name || log.username)}</strong>
                <span class="activity-meta">${escapeHtml(log.ip || '-')} · ${escapeHtml(formatTime(log.timestamp))}</span>
            </div>
            <div class="activity-action">${escapeHtml(log.action || '')}</div>
        `;
        activityLogListEl.appendChild(li);
    });
}   