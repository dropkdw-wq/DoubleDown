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

let db = null;
let usersCache = [];
let onlineCache = {};
let isUsersLoaded = false;
let isConnected = false;
let onlineListenerAttached = false;

// Firebase 키 금지 문자(. # $ [ ] /)만 안전하게 치환해 한글/영문 키 가독성 유지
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

// =========================================================
// Firebase 초기화 및 실시간 동기화
// =========================================================
async function initFirebase() {
    try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();

        const initSnap = await db.ref('meta/v4Initialized').once('value');
        if (!initSnap.val()) {
            const initialUsersObj = {};
            DEFAULT_USERS.forEach(user => {
                initialUsersObj[toSafeKey(user.username)] = user;
            });
            await db.ref('users').set(initialUsersObj);
            await db.ref('meta/v4Initialized').set(true);
        }

        db.ref('users').on('value', function(snapshot) {
            const data = snapshot.val() || {};
            usersCache = Object.values(data);
            isUsersLoaded = true;
            updateScreen();
        });

        db.ref('.info/connected').on('value', function(snapshot) {
            isConnected = snapshot.val() === true;
            if (isConnected) {
                syncPresence();
            }
        });
    } catch (err) {
        console.error('Firebase 연결 오류:', err);
    }
}

function attachOwnerOnlineListener() {
    if (!db || onlineListenerAttached) return;
    onlineListenerAttached = true;
    db.ref('online').on('value', function(snapshot) {
        onlineCache = snapshot.val() || {};
        renderOnlineUsers();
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
            renderOnlineUsers();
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
const onlineUsersSection = document.getElementById('onlineUsersSection');
const onlineCountEl = document.getElementById('onlineCount');
const onlineUserListEl = document.getElementById('onlineUserList');
const logoutBtn = document.getElementById('logoutBtn');
const createAccountForm = document.getElementById('createAccountForm');
const newRoleSelect = document.getElementById('newRole');
const newDisplayNameInput = document.getElementById('newDisplayName');
const newUsernameInput = document.getElementById('newUsername');
const newPasswordInput = document.getElementById('newPassword');
const userListEl = document.getElementById('userList');

function renderOnlineUsers() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser?.role !== 'owner') {
        onlineUsersSection.style.display = 'none';
        onlineUserListEl.innerHTML = '';
        return;
    }

    const onlineMap = isFirebaseEnabled ? onlineCache : getLocalOnlineMap();
    const uniqueUsers = [];
    const seen = new Set();

    Object.values(onlineMap).forEach(entry => {
        if (entry && !seen.has(entry.username)) {
            seen.add(entry.username);
            uniqueUsers.push(entry);
        }
    });

    onlineCountEl.textContent = `${uniqueUsers.length}명`;
    onlineUserListEl.innerHTML = '';

    if (uniqueUsers.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'online-empty';
        emptyLi.textContent = '접속 중인 사용자가 없습니다.';
        onlineUserListEl.appendChild(emptyLi);
        return;
    }

    uniqueUsers.forEach(entry => {
        const li = document.createElement('li');
        li.className = 'online-chip';

        const dot = document.createElement('span');
        dot.className = 'online-dot';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = entry.name;

        li.appendChild(dot);
        li.appendChild(nameSpan);
        onlineUserListEl.appendChild(li);
    });
}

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
            renderUserList();

            if (currentUser.role === 'owner') {
                onlineUsersSection.style.display = 'block';
                if (isFirebaseEnabled) {
                    attachOwnerOnlineListener();
                } else {
                    renderOnlineUsers();
                }
            } else {
                detachOwnerOnlineListener();
                onlineUsersSection.style.display = 'none';
                onlineUserListEl.innerHTML = '';
            }
        } else {
            detachOwnerOnlineListener();
            adminPanel.style.display = 'none';
            onlineUsersSection.style.display = 'none';
            onlineUserListEl.innerHTML = '';
        }

        syncPresence();
    } else {
        detachOwnerOnlineListener();
        removeOwnPresence();
        loginView.style.display = 'flex';
        mainView.style.display = 'none';
        onlineUsersSection.style.display = 'none';
        onlineUserListEl.innerHTML = '';

        userLoginSection.style.display = 'block';
        adminLoginSection.style.display = 'none';
        showAdminLoginBtn.style.display = 'block';
        userLoginForm.reset();
        adminLoginForm.reset();
        userErrorMessage.textContent = '';
        errorMessage.textContent = '';
    }
}

// 앱 시작
if (isFirebaseEnabled) {
    updateScreen();
    initFirebase();
} else {
    initLocalUsers();
    updateScreen();
    setInterval(syncPresence, 3000);
    window.addEventListener('beforeunload', removeOwnPresence);
    window.addEventListener('pagehide', removeOwnPresence);
    window.addEventListener('storage', function(e) {
        if (e.key === 'gameSiteOnline') {
            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            if (currentUser?.role === 'owner') {
                renderOnlineUsers();
            }
        }
        if (e.key === 'gameSiteUsers') {
            updateScreen();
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
        userErrorMessage.textContent = '등록되지 않은 이름입니다.';
        return;
    }

    if (foundUser.role === 'admin' || foundUser.role === 'owner') {
        userErrorMessage.textContent = '관리자 로그인을 이용해 주세요.';
        return;
    }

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
        sessionStorage.setItem('currentUser', JSON.stringify({
            name: foundAdmin.name || foundAdmin.username,
            username: foundAdmin.username,
            role: foundAdmin.role
        }));
        updateScreen();
    } else {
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
        alert('이미 등록된 이름 또는 아이디입니다.');
        return;
    }

    const newUserObj = {
        name: newName,
        username: newUsername,
        password: newPassword,
        role: newRole
    };

    if (isFirebaseEnabled && db) {
        await db.ref('users/' + toSafeKey(newUsername)).set(newUserObj);
    } else {
        users.push(newUserObj);
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
        renderUserList();
    }

    createAccountForm.reset();
    updateAdminFormFields();
});

async function deleteUser(targetUsername) {
    const users = getUsers();
    const target = users.find(u => u.username === targetUsername);
    const displayLabel = target ? (target.name || target.username) : targetUsername;

    if (!confirm(`${displayLabel} 계정을 삭제할까요?`)) {
        return;
    }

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
        renderOnlineUsers();
    }
}

function renderUserList() {
    const users = getUsers();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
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
            (currentUser?.role === 'owner' || user.role === 'user');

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