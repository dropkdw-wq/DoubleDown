function initUsers() {
    let users = JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
    const isInitialized = localStorage.getItem('gameSiteUsers_v4');

    // 기존 ldadmin, 테스트 admin, 관리자/오너로 전환된 4명의 중복 일반 계정 정리
    const replacedNames = ['admin', 'ldadmin', '김단우', '이서윤', '황지훈', '이서연'];
    users = users.filter(u => !replacedNames.includes(u.username));

    if (!isInitialized) {
        const defaultUsers = [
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

        const extraUsers = users
            .filter(u => !defaultUsers.some(def => def.username === u.username))
            .map(u => ({
                name: u.name || u.username,
                username: u.username,
                password: u.password || '',
                role: u.role || 'user'
            }));

        users = [...defaultUsers, ...extraUsers];
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
        localStorage.setItem('gameSiteUsers_v4', 'true');
    } else if (!users.some(u => u.role === 'owner')) {
        users.unshift({ name: '김단우', username: 'KIMDANWOO24', password: 'kdw2448!', role: 'owner' });
        localStorage.setItem('gameSiteUsers', JSON.stringify(users));
    }
}

initUsers();

function getUsers() {
    return JSON.parse(localStorage.getItem('gameSiteUsers')) || [];
}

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

function updateScreen() {
    let currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    // 삭제된 계정(예: 기존 ldadmin)으로 세션이 남아있으면 자동 로그아웃
    if (currentUser) {
        const users = getUsers();
        const validUser = users.find(u => u.username === currentUser.username);
        if (!validUser) {
            sessionStorage.removeItem('currentUser');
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
        } else {
            adminPanel.style.display = 'none';
        }
    } else {
        loginView.style.display = 'flex';
        mainView.style.display = 'none';

        userLoginSection.style.display = 'block';
        adminLoginSection.style.display = 'none';
        showAdminLoginBtn.style.display = 'block';
        userLoginForm.reset();
        adminLoginForm.reset();
        userErrorMessage.textContent = '';
        errorMessage.textContent = '';
    }
}

updateScreen();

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

userLoginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const guestName = document.getElementById('guestName').value.trim();

    if (!guestName) return;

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

adminLoginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('adminUsername').value.trim();
    const passwordInput = document.getElementById('adminPassword').value;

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

createAccountForm.addEventListener('submit', function(e) {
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

    users.push({
        name: newName,
        username: newUsername,
        password: newPassword,
        role: newRole
    });
    localStorage.setItem('gameSiteUsers', JSON.stringify(users));

    createAccountForm.reset();
    updateAdminFormFields();
    renderUserList();
});

function deleteUser(targetUsername) {
    const users = getUsers();
    const target = users.find(u => u.username === targetUsername);
    const displayLabel = target ? (target.name || target.username) : targetUsername;

    if (!confirm(`${displayLabel} 계정을 삭제할까요?`)) {
        return;
    }

    const updated = users.filter(u => u.username !== targetUsername);
    localStorage.setItem('gameSiteUsers', JSON.stringify(updated));
    renderUserList();
}

function renderUserList() {
    const users = getUsers();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    userListEl.innerHTML = '';

    users.forEach(user => {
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