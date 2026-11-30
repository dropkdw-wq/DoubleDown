const firebaseConfig = {
    apiKey: "AIzaSyBCqgbwZIlafQwGbyCtbHfg62T8A4AZJKI",
    authDomain: "doubledown-kdw.firebaseapp.com",
    databaseURL: "https://doubledown-kdw-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "doubledown-kdw",
    storageBucket: "doubledown-kdw.firebasestorage.app",
    messagingSenderId: "497898837345",
    appId: "1:497898837345:web:ed1f38ca92b2b5dd71a120"
};

const DEFAULT_USERS = [
    { name: '김단우', username: 'KIMDANWOO24', password: 'kdw2448!', role: 'owner' },
    { name: '이서윤', username: '냥냥이', password: '141202', role: 'admin' },
    { name: '황지훈', username: 'Jihoon0530', password: '12341234', role: 'admin' },
    { name: '이서연', username: '소브', password: 'camelcamel', role: 'admin' },
    { name: '기연서', username: '기연서', password: '', role: 'user' },
    { name: '김가현', username: '김가현', password: '', role: 'user' },
    { name: '김민서', username: '김민서', password: '', role: 'user' },
    { name: '김정후', username: '김정후', password: '', role: 'user' },
    { name: '김지유', username: '김지유', password: '', role: 'user' },
    { name: '박세연', username: '박세연', password: '', role: 'user' },
    { name: '박정우', username: '박정우', password: '', role: 'user' },
    { name: '박준우', username: '박준우', password: '', role: 'user' },
    { name: '박혜민', username: '박혜민', password: '', role: 'user' },
    { name: '변주원', username: '변주원', password: '', role: 'user' },
    { name: '시카츠미아', username: '시카츠미아', password: '', role: 'user' },
    { name: '신연재', username: '신연재', password: '', role: 'user' },
    { name: '이준명', username: '이준명', password: '', role: 'user' },
    { name: '황선하', username: '황선하', password: '', role: 'user' },
    { name: '황지성', username: '황지성', password: '', role: 'user' }
];

const isFirebaseEnabled =
    typeof firebase !== 'undefined' &&
    Boolean(firebaseConfig.databaseURL) &&
    !firebaseConfig.databaseURL.includes('여기에');

const TURN_LIMIT_MS = 30000;
const MAX_WRONG_STREAK = 5;
const HANBANG_PROTECT_WORDS = 10;
const MIN_STARTER_CHAR_WORDS = 300;

let db = null;
let usersCache = [];
let onlineCache = {};
let isUsersLoaded = false;
let isConnected = false;
let onlineListenerAttached = false;
let serverTimeOffset = 0;

let activeGameCache = null;
let challengesCache = {};
let lastBoardSignature = '';
let lastTurnKey = '';
let localGameError = '';
let pendingWrongAnim = false;

let feedInitialized = false;
let challengeFeedInitialized = false;
let prevChallengeCount = 0;
let prevGameStatus = null;
let prevPlayedCount = 0;
let lastTickSecond = -1;

// =========================================================
// Web Audio API 사운드 엔진 (배경음악 + 전체 효과음)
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
    playClickSound();
});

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

    const colors = ['#F37570', '#EA605A', '#FAD5D3', '#1A1A1A', '#EFECE6'];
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

// 단어 사전 + 시작 글자별 색인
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

// 한국어 두음법칙 적용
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

// 한방단어 판별 엔진: 끝 글자(두음법칙 포함)로 이을 수 있는 미사용 단어가 0개면 true
function isHanbangWord(word, usedWordsObj) {
    ensureDictionaryBuilt();
    const lastChar = word[word.length - 1];
    const allowedStarts = getAllowedStartChars(lastChar);
    const used = usedWordsObj || {};

    for (let i = 0; i < allowedStarts.length; i++) {
        const candidates = START_CHAR_MAP.get(allowedStarts[i]);
        if (!candidates) continue;

        for (let j = 0; j < candidates.length; j++) {
            const candidate = candidates[j];
            if (candidate === word) continue;
            if (!used[toSafeKey(candidate)]) {
                return false;
            }
        }
    }
    return true;
}

// 시작 제시어: 두음법칙 포함 이을 수 있는 단어가 최소 300개 이상인 한글 한 글자
function pickStarterChar() {
    ensureDictionaryBuilt();
    const candidates = [];

    for (const [ch, list] of START_CHAR_MAP.entries()) {
        const code = ch.charCodeAt(0);
        if (code < 0xAC00 || code > 0xD7A3) continue;

        const totalFollowUps = countFollowUpWords(ch);
        if (totalFollowUps >= MIN_STARTER_CHAR_WORDS) {
            if (list.some(w => !isHanbangWord(w, {}))) {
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
        alert('Firebase 권한 오류입니다. Realtime Database 규칙(.read / .write)을 확인해 주세요.');
    } else {
        alert('서버 통신 중 오류가 발생했습니다.');
    }
}

// =========================================================
// 로컬 저장소 폴백
// =========================================================
function initLocalUsers() {
    let users = JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
    const isInitialized = localStorage.getItem('gameSiteUsers_v4');
    const replacedNames = ['admin', 'ldadmin', '김단우', '이서윤', '황지훈', '이서연'];
    users = users.filter(u => !replacedNames.includes(u.username));

    if (!isInitialized) {
        const extraUsers = users
            .filter(u => !DEFAULT_USERS.some(def => def.username === u.username))
            .map(u => ({
                name: u.name || u.username,
                username: u.username,
                password: u.password || '',
                role: u.role || 'user'
            }));
        users = [...DEFAULT_USERS, ...extraUsers];
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
        localStorage.setItem('gameSiteUsers_v4', 'true');
    } else if (!users.some(u => u.role === 'owner')) {
        users.unshift(DEFAULT_USERS[0]);
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
    }
    usersCache = users;
    isUsersLoaded = true;
}

const ONLINE_TIMEOUT_MS = 10000;

function getLocalOnlineMap() {
    const raw = JSON.parse(localStorage.getItem('gameSiteOnline')) || {};
    const now = Date.now();
    const active = {};
    Object.keys(raw).forEach(key => {
        if (now - raw[key].lastSeen <= ONLINE_TIMEOUT_MS) {
            active[key] = raw[key];
        }
    });
    return active;
}

function loadLocalWordChain() {
    activeGameCache = JSON.parse(localStorage.getItem('gameSiteWordChainActive')) || null;
    challengesCache = JSON.parse(localStorage.getItem('gameSiteWordChainChallenges')) || {};
}

function processGameAudioTransitions() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const game = activeGameCache;
    const status = game?.status || null;
    const history = Array.isArray(game?.history) ? game.history : [];
    const playedCount = history.filter(item => item.player !== 'system').length;

    setBgmMode(status === 'playing' ? 'game' : 'lobby');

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

// =========================================================
// Firebase 초기화 및 실시간 동기화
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

        db.ref('users').on('value', function(snapshot) {
            const data = snapshot.val() || {};
            usersCache = Object.values(data);
            isUsersLoaded = true;
            updateScreen();
        }, handleFirebaseError);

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
            renderGameBoard();
        }, handleFirebaseError);

        db.ref('wordchain/challenges').on('value', function(snapshot) {
            challengesCache = snapshot.val() || {};
            processChallengeAudioTransitions();
            renderGameBoard();
        }, handleFirebaseError);

        const initSnap = await db.ref('meta/v4Initialized').once('value');
        if (!initSnap.val()) {
            const initialUsersObj = {};
            DEFAULT_USERS.forEach(user => {
                initialUsersObj[toSafeKey(user.username)] = user;
            });
            await db.ref('users').set(initialUsersObj);
            await db.ref('meta/v4Initialized').set(true);
        }
    } catch (err) {
        handleFirebaseError(err);
    }
}

function attachOwnerOnlineListener() {
    if (!db || onlineListenerAttached) return;
    onlineListenerAttached = true;
    db.ref('online').on('value', function(snapshot) {
        onlineCache = snapshot.val() || {};
        renderUserList();
    });
}

function detachOwnerOnlineListener() {
    if (!db || !onlineListenerAttached) return;
    db.ref('online').off('value');
    onlineListenerAttached = false;
    onlineCache = {};
}

function syncPresence() {
    const tabId = getTabId();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (isFirebaseEnabled) {
        if (!db || !isConnected) return;
        const onlineRef = db.ref('online/' + tabId);

        if (currentUser) {
            onlineRef.onDisconnect().remove().then(function() {
                onlineRef.set({
                    name: currentUser.name || currentUser.username,
                    username: currentUser.username,
                    role: currentUser.role,
                    connectedAt: firebase.database.ServerValue.TIMESTAMP
                });
            });
        } else {
            onlineRef.onDisconnect().cancel();
            onlineRef.remove();
        }
    } else {
        const onlineMap = getLocalOnlineMap();
        if (currentUser) {
            onlineMap[tabId] = {
                name: currentUser.name || currentUser.username,
                username: currentUser.username,
                role: currentUser.role,
                lastSeen: Date.now()
            };
        } else {
            delete onlineMap[tabId];
        }
        localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));
        onlineCache = onlineMap;
        if (currentUser?.role === 'owner') {
            renderUserList();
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
        }
    } else {
        const onlineMap = JSON.parse(localStorage.getItem('gameSiteOnline')) || {};
        delete onlineMap[tabId];
        localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));
    }
}

function getUsers() {
    if (isFirebaseEnabled) {
        return usersCache;
    }
    return JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
}

function getOnlineUsernames() {
    const onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap();
    const set = new Set();
    Object.values(onlineMap).forEach(entry => {
        if (entry && entry.username) {
            set.add(entry.username);
        }
    });
    return set;
}

// DOM 요소
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');

const userLoginSection = document.getElementById('userLoginSection');
const adminLoginSection = document.getElementById('adminLoginSection');
const userLoginForm = document.getElementById('userLoginForm');
const adminLoginForm = document.getElementById('adminLoginForm');

const showAdminLoginBtn = document.getElementById('showAdminLoginBtn');
const backToUserBtn = document.getElementById('backToUserBtn');
const userErrorMessage = document.getElementById('userErrorMessage');
const errorMessage = document.getElementById('errorMessage');

const userDisplay = document.getElementById('userDisplay');
const adminPanel = document.getElementById('adminPanel');
const logoutBtn = document.getElementById('logoutBtn');
const createAccountForm = document.getElementById('createAccountForm');
const newRoleSelect = document.getElementById('newRole');
const newDisplayNameInput = document.getElementById('newDisplayName');
const newUsernameInput = document.getElementById('newUsername');
const newPasswordInput = document.getElementById('newPassword');
const userListEl = document.getElementById('userList');

const gameBoardEl = document.getElementById('gameBoard');
const gameStatusTagEl = document.getElementById('gameStatusTag');

// =========================================================
// 끝말잇기 게임 액션
// =========================================================
async function sendChallenge() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role === 'owner') return;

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
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function cancelChallenge(targetUsername) {
    const safeKey = toSafeKey(targetUsername);
    try {
        if (isFirebaseEnabled && db) {
            await db.ref('wordchain/challenges/' + safeKey).remove();
        } else {
            delete challengesCache[safeKey];
            localStorage.setItem('gameSiteWordChainChallenges', JSON.stringify(challengesCache));
            renderGameBoard();
        }
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function acceptChallenge(challengerUsername) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;
    if (activeGameCache && activeGameCache.status === 'playing') {
        alert('이미 진행 중인 게임이 있습니다.');
        return;
    }

    const safeKey = toSafeKey(challengerUsername);
    const challenge = challengesCache[safeKey];
    if (!challenge) return;

    const starterChar = pickStarterChar();
    if (!starterChar) {
        alert('words.js에 등록된 단어가 없습니다.');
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
    let errorReason = '';

    if (!wordSet.has(word)) {
        errorReason = '사전에 없는 단어입니다.';
    } else if (game.lastWord) {
        const lastChar = game.lastWord[game.lastWord.length - 1];
        const allowedStarts = getAllowedStartChars(lastChar);
        if (!allowedStarts.includes(word[0])) {
            const label = allowedStarts.join(' 또는 ');
            errorReason = `'${label}'(으)로 시작하는 단어를 입력하세요.`;
        }
    }

    if (!errorReason && game.usedWords && game.usedWords[toSafeKey(word)]) {
        errorReason = '이미 사용한 단어입니다.';
    }

    const isHanbang = !errorReason ? isHanbangWord(word, game.usedWords) : false;

    // 처음 10단어 동안은 한방단어 금지
    if (!errorReason && playedCount < HANBANG_PROTECT_WORDS && isHanbang) {
        errorReason = `한방단어 금지 기간(10단어 미만)입니다! 이어지는 단어를 입력하세요.`;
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
                    renderGameBoard();
                }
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
            }
            return;
        }

        // 정답 등록
        localGameError = '';
        pendingWrongAnim = false;
        const nextHistory = [...history, {
            player: myRole,
            name: currentUser.name || currentUser.username,
            word: word
        }];

        // 10단어 보호기간 이후 한방단어 입력 시 -> 자동 승리 종료
        if (playedCount >= HANBANG_PROTECT_WORDS && isHanbang) {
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
                renderGameBoard();
            }
            return;
        }

        // 일반 턴 진행
        const nextTurn = myRole === 'owner' ? 'challenger' : 'owner';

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
    if (!confirm('기권하시겠습니까?')) return;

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
            renderGameBoard();
        }
    } catch (err) {
        handleFirebaseError(err);
    }
}

async function closeFinishedGame() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') return;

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
        });
    } else {
        const loserRole = game.turn;
        activeGameCache.status = 'finished';
        activeGameCache.winner = loserRole === 'owner' ? 'challenger' : 'owner';
        activeGameCache.endReason = 'timeout';
        localStorage.setItem('gameSiteWordChainActive', JSON.stringify(activeGameCache));
        processGameAudioTransitions();
        renderGameBoard();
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
    const game = activeGameCache;
    const challengeList = Object.values(challengesCache || {});

    const signature = JSON.stringify({
        user: currentUser.username,
        role: currentUser.role,
        game: game,
        challenges: isOwner ? challengeList : challengeList.filter(c => c.username === currentUser.username)
    });

    if (signature === lastBoardSignature) {
        if (pendingWrongAnim) {
            pendingWrongAnim = false;
            triggerWrongVisual();
        }
        return;
    }
    lastBoardSignature = signature;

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
                ? `'${allowed[0]}' (두음법칙 '${allowed.slice(1).join("', '")}' 가능)`
                : `'${allowed[0]}'`;
        }

        let bannerText = '';
        if (isPlaying) {
            if (isMyTurn) {
                bannerText = `내 차례 · 시작 글자: <span class="next-char-badge">${nextCharText}</span>`;
            } else {
                const turnOwnerName = game.turn === 'owner' ? game.owner.name : game.challenger.name;
                bannerText = `${turnOwnerName} 입력 중 · 다음 글자: <span class="next-char-badge">${nextCharText}</span>`;
            }
        }

        const ruleRightHtml = playedCount < HANBANG_PROTECT_WORDS
            ? `<span class="hanbang-notice">한방단어 금지 중 (${playedCount}/${HANBANG_PROTECT_WORDS})</span>`
            : `<span>${playedCount}단어</span>`;

        const reasonMap = {
            timeout: '30초 시간 초과',
            forfeit: '기권',
            five_wrong: '5회 연속 오답',
            hanbang: '한방단어 적중'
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
                <span>사유: ${reasonMap[game.endReason] || '종료'} · 총 ${playedCount}단어</span>
            `;
            resultBanner.appendChild(resultText);

            if (isOwner) {
                const closeBtn = document.createElement('button');
                closeBtn.type = 'button';
                closeBtn.className = 'btn-primary btn-compact';
                closeBtn.textContent = '종료';
                closeBtn.addEventListener('click', closeFinishedGame);
                resultBanner.appendChild(closeBtn);
            }
            wrap.appendChild(resultBanner);

            // 승리자에게 꽃가루 애니메이션 발동
            if (isMyWin) {
                setTimeout(() => spawnVictoryConfetti(gameBoardEl), 40);
            }
        }

        // 카톡형 채팅 말풍선 렌더링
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
            input.placeholder = isMyTurn ? '단어를 입력하세요' : '상대 차례입니다';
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
                    <p>도전 요청을 기다리는 중입니다.</p>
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
    } else {
        const myChallenge = challengesCache[toSafeKey(currentUser.username)];
        const idle = document.createElement('div');
        idle.className = 'board-idle';

        if (myChallenge) {
            const msg = document.createElement('p');
            msg.textContent = '수락을 기다리는 중입니다.';

            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'btn-outline';
            cancelBtn.textContent = '도전 취소';
            cancelBtn.addEventListener('click', () => cancelChallenge(currentUser.username));

            idle.appendChild(msg);
            idle.appendChild(cancelBtn);
        } else {
            const msg = document.createElement('p');
            msg.textContent = '김단우님에게 끝말잇기 대결을 신청할 수 있습니다.';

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
        }
    }

    if (currentUser) {
        loginView.style.display = 'none';
        mainView.style.display = 'block';

        userDisplay.textContent = currentUser.name || currentUser.username;

        if (currentUser.role === 'admin' || currentUser.role === 'owner') {
            adminPanel.style.display = 'block';
            updateAdminFormFields();

            if (currentUser.role === 'owner' && isFirebaseEnabled) {
                attachOwnerOnlineListener();
            } else if (currentUser.role !== 'owner') {
                detachOwnerOnlineListener();
            }

            renderUserList();
        } else {
            detachOwnerOnlineListener();
            adminPanel.style.display = 'none';
        }

        syncPresence();
        renderGameBoard();
    } else {
        detachOwnerOnlineListener();
        removeOwnPresence();
        setBgmMode('lobby');
        loginView.style.display = 'flex';
        mainView.style.display = 'none';
        lastBoardSignature = '';

        userLoginSection.style.display = 'block';
        adminLoginSection.style.display = 'none';
        showAdminLoginBtn.style.display = 'block';
        userLoginForm.reset();
        adminLoginForm.reset();
        userErrorMessage.textContent = '';
        errorMessage.textContent = '';
    }
}

setInterval(updateTimerDisplay, 250);

if (isFirebaseEnabled) {
    updateScreen();
    initFirebase();
} else {
    initLocalUsers();
    loadLocalWordChain();
    processGameAudioTransitions();
    processChallengeAudioTransitions();
    updateScreen();
    setInterval(syncPresence, 3000);
    window.addEventListener('beforeunload', removeOwnPresence);
    window.addEventListener('pagehide', removeOwnPresence);
    window.addEventListener('storage', function(e) {
        if (e.key === 'gameSiteOnline') {
            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            if (currentUser?.role === 'owner') {
                renderUserList();
            }
        }
        if (e.key === 'gameSiteUsers') {
            updateScreen();
        }
        if (e.key === 'gameSiteWordChainActive' || e.key === 'gameSiteWordChainChallenges') {
            loadLocalWordChain();
            processGameAudioTransitions();
            processChallengeAudioTransitions();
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
});

backToUserBtn.addEventListener('click', function() {
    adminLoginSection.style.display = 'none';
    userLoginSection.style.display = 'block';
    showAdminLoginBtn.style.display = 'block';
    adminLoginForm.reset();
    userErrorMessage.textContent = '';
    errorMessage.textContent = '';
});

async function ensureUsersLoaded() {
    if (isUsersLoaded || !isFirebaseEnabled || !db) return;
    const snap = await db.ref('users').once('value');
    usersCache = Object.values(snap.val() || {});
    isUsersLoaded = true;
}

userLoginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const guestName = document.getElementById('guestName').value.trim();

    if (!guestName) return;

    await ensureUsersLoaded();
    const users = getUsers();
    const foundUser = users.find(u => u.username === guestName || u.name === guestName);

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

    playLoginSound();
    sessionStorage.setItem('currentUser', JSON.stringify({
        name: foundUser.name || foundUser.username,
        username: foundUser.username,
        role: foundUser.role
    }));
    updateScreen();
});

adminLoginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('adminUsername').value.trim();
    const passwordInput = document.getElementById('adminPassword').value;

    await ensureUsersLoaded();
    const users = getUsers();
    const foundAdmin = users.find(
        u =>
            u.username === usernameInput &&
            u.password === passwordInput &&
            (u.role === 'admin' || u.role === 'owner')
    );

    if (foundAdmin) {
        playLoginSound();
        sessionStorage.setItem('currentUser', JSON.stringify({
            name: foundAdmin.name || foundAdmin.username,
            username: foundAdmin.username,
            role: foundAdmin.role
        }));
        updateScreen();
    } else {
        playWrongSound();
        errorMessage.textContent = '아이디 또는 비밀번호가 일치하지 않습니다.';
    }
});

logoutBtn.addEventListener('click', function() {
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
        newPasswordInput.style.display = 'none';
        newPasswordInput.required = false;
        newPasswordInput.value = '';
    } else {
        newDisplayNameInput.style.display = 'block';
        newDisplayNameInput.required = true;
        newUsernameInput.placeholder = '아이디';
        newPasswordInput.style.display = 'block';
        newPasswordInput.required = true;
    }
}

newRoleSelect.addEventListener('change', updateAdminFormFields);

createAccountForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const newRole = newRoleSelect.value;
    const newUsername = newUsernameInput.value.trim();
    const newName = newRole === 'user' ? newUsername : newDisplayNameInput.value.trim();
    const newPassword = newRole === 'user' ? '' : newPasswordInput.value;

    const users = getUsers();

    if (users.some(u => u.username === newUsername)) {
        playWrongSound();
        alert('이미 등록된 이름 또는 아이디입니다.');
        return;
    }

    const newUserObj = {
        name: newName,
        username: newUsername,
        password: newPassword,
        role: newRole
    };

    try {
        if (isFirebaseEnabled && db) {
            await db.ref('users/' + toSafeKey(newUsername)).set(newUserObj);
        } else {
            users.push(newUserObj);
            localStorage.setItem('gameSiteUsers', JSON.stringify(users));
            renderUserList();
        }

        createAccountForm.reset();
        updateAdminFormFields();
    } catch (err) {
        handleFirebaseError(err);
    }
});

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

            const onlineMap = getLocalOnlineMap();
            Object.keys(onlineMap).forEach(tabId => {
                if (onlineMap[tabId].username === targetUsername) {
                    delete onlineMap[tabId];
                }
            });
            localStorage.setItem('gameSiteOnline', JSON.stringify(onlineMap));

            renderUserList();
        }
    } catch (err) {
        handleFirebaseError(err);
    }
}

function renderUserList() {
    const users = getUsers();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isOwner = currentUser?.role === 'owner';
    const onlineSet = isOwner ? getOnlineUsernames() : new Set();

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

        if (isOwner && onlineSet.has(user.username)) {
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

        if (user.role === 'owner' || user.role === 'admin') {
            const credSpan = document.createElement('span');
            credSpan.className = 'pw-text';
            credSpan.textContent = `· ${user.username} / ${user.password}`;
            infoDiv.appendChild(credSpan);

            const roleTag = document.createElement('span');
            roleTag.className = user.role === 'owner' ? 'role-tag role-tag-owner' : 'role-tag';
            roleTag.textContent = user.role === 'owner' ? '오너' : '관리자';
            infoDiv.appendChild(roleTag);
        }

        li.appendChild(infoDiv);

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
            li.appendChild(deleteBtn);
        }

        userListEl.appendChild(li);
    });
}