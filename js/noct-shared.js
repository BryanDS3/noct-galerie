/* NOCT — logique commune à toutes les pages : thème clair/sombre, connexion simulée, menu utilisateur */

const NOCT_CHROME_LABELS = {
    fr: { connexion: "CONNEXION", profil: "Profil", dashboard: "Tableau de bord", deconnexion: "Déconnexion" },
    en: { connexion: "LOGIN", profil: "Profile", dashboard: "Dashboard", deconnexion: "Logout" },
    zh: { connexion: "登录", profil: "个人资料", dashboard: "仪表板", deconnexion: "登出" },
    ru: { connexion: "ВХОД", profil: "Профиль", dashboard: "Панель управления", deconnexion: "Выйти" },
    ar: { connexion: "تسجيل الدخول", profil: "الملف الشخصي", dashboard: "لوحة التحكم", deconnexion: "تسجيل الخروج" },
    ja: { connexion: "ログイン", profil: "プロフィール", dashboard: "ダッシュボード", deconnexion: "ログアウト" },
    pt: { connexion: "ENTRAR", profil: "Perfil", dashboard: "Painel", deconnexion: "Sair" },
    de: { connexion: "LOGIN", profil: "Profil", dashboard: "Dashboard", deconnexion: "Abmelden" },
    es: { connexion: "CONEXIÓN", profil: "Perfil", dashboard: "Panel de control", deconnexion: "Cerrar sesión" },
    ko: { connexion: "로그인", profil: "프로필", dashboard: "대시보드", deconnexion: "로그아웃" },
    th: { connexion: "เข้าสู่ระบบ", profil: "โปรไฟล์", dashboard: "แผงควบคุม", deconnexion: "ออกจากระบบ" },
    vi: { connexion: "ĐĂNG NHẬP", profil: "Hồ sơ", dashboard: "Bảng điều khiển", deconnexion: "Đăng xuất" }
};

function noctLabel(key) {
    const lang = localStorage.getItem('siteLang') || 'fr';
    const dict = NOCT_CHROME_LABELS[lang] || NOCT_CHROME_LABELS.fr;
    return dict[key] || NOCT_CHROME_LABELS.fr[key];
}

/* --- MODALE DE CONNEXION --- */
function openAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('active');
}
function openLoginModal() { openAuthModal(); }

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
}

function simulateLogin(provider) {
    const username = prompt("Entrez votre pseudo pour la simulation " + provider + " :");
    if (username && username.trim() !== "") {
        const userObj = { name: username.trim(), avatar: "img/avatar_default.svg", provider: provider };
        localStorage.setItem('noct_user', JSON.stringify(userObj));
        closeAuthModal();
        updateAllVisuals();
    }
}

function handleLogout() {
    localStorage.removeItem('noct_user');
    checkLoginStatus();
}
function logoutAccount() { handleLogout(); }

/* --- BLOC CONNEXION DE L'EN-TÊTE --- */
function checkLoginStatus() {
    const authBlock = document.getElementById('auth-header-block');
    if (!authBlock) return;

    const currentUser = localStorage.getItem('noct_user');
    const isDark = document.body.classList.contains('dark-mode');
    const suffix = isDark ? 'white' : 'black';

    if (currentUser) {
        const user = JSON.parse(currentUser);
        authBlock.className = "header-item logged-in";
        authBlock.innerHTML = `
            <span>${user.name.toUpperCase()}</span>
            <img src="${user.avatar}" class="avatar-header">
            <ul class="dropdown">
                <li onclick="location.href='profile.html'">${noctLabel('profil')}</li>
                <li onclick="location.href='dashboard.html'">${noctLabel('dashboard')}</li>
                <li onclick="handleLogout()">${noctLabel('deconnexion')}</li>
            </ul>
        `;
        authBlock.onclick = null;
    } else {
        authBlock.className = "header-item";
        authBlock.innerHTML = `
            <span>${noctLabel('connexion')}</span>
            <img src="img/login_${suffix}.png" id="login-icon" class="icon-header">
        `;
        authBlock.onclick = openAuthModal;
    }
}
function updateAuthHeader() { checkLoginStatus(); }

/* --- THÈME CLAIR / SOMBRE --- */
function updateAllVisuals() {
    const isDark = document.body.classList.contains('dark-mode');
    const suffix = isDark ? 'white' : 'black';

    const setSrc = (id, file) => {
        const el = document.getElementById(id);
        if (el) el.src = `img/${file}_${suffix}.png`;
    };

    setSrc('theme-icon', 'theme');
    setSrc('lang-icon', 'languages');
    setSrc('logo-header', 'logo');
    setSrc('logo-signature', 'logo');
    setSrc('main-logo', 'logo');
    setSrc('search-icon', 'lens');
    setSrc('search-icon-img', 'lens');
    setSrc('overlay-search-icon', 'lens');

    checkLoginStatus();

    if (typeof noctUpdateSlideshowVisuals === 'function') {
        noctUpdateSlideshowVisuals(isDark);
    }
}
function applyTheme() { updateAllVisuals(); }

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('siteTheme', isDark ? 'dark' : 'light');
    updateAllVisuals();
}

function applyPersistentTheme() {
    const savedTheme = localStorage.getItem('siteTheme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
    } else {
        document.body.classList.add('dark-mode');
    }
    updateAllVisuals();
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAuthModal();
});

/* --- VRAIE CONNEXION GOOGLE (Google Identity Services) --- */
// Remplacer par le Client ID créé sur console.cloud.google.com (Google Auth Platform > Clients)
const NOCT_GOOGLE_CLIENT_ID = "154542524221-ge7mikv39dfp1ii19os1b8jega93lrtj.apps.googleusercontent.com";

function noctDecodeGoogleJwt(token) {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
        atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
    );
    return JSON.parse(jsonPayload);
}

function handleGoogleCredentialResponse(response) {
    const payload = noctDecodeGoogleJwt(response.credential);
    const userObj = {
        name: payload.name || payload.email || 'Utilisateur Google',
        avatar: payload.picture || 'img/avatar_default.svg',
        provider: 'Google'
    };
    localStorage.setItem('noct_user', JSON.stringify(userObj));
    closeAuthModal();
    updateAllVisuals();
}

function noctInitGoogleSignIn() {
    const container = document.getElementById('google-signin-btn');
    if (!container) return;

    const notConfigured = !NOCT_GOOGLE_CLIENT_ID || NOCT_GOOGLE_CLIENT_ID.indexOf('REMPLACER') !== -1;
    const notLoaded = typeof google === 'undefined' || !google.accounts || !google.accounts.id;

    if (notConfigured || notLoaded) {
        container.textContent = 'Connexion Google à configurer';
        container.style.opacity = '0.5';
        container.style.fontSize = '0.8rem';
        container.style.textAlign = 'center';
        return;
    }

    google.accounts.id.initialize({
        client_id: NOCT_GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse
    });
    const buttonWidth = Math.max(200, Math.min(240, window.innerWidth - 100));
    google.accounts.id.renderButton(container, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'pill',
        width: buttonWidth
    });
}
window.addEventListener('load', noctInitGoogleSignIn);

/* --- VRAIE CONNEXION DISCORD (OAuth2, implicit grant, sans serveur) --- */
// Remplacer par le Client ID créé sur discord.com/developers/applications
const NOCT_DISCORD_CLIENT_ID = "1576605039466909696";

function noctLoginWithDiscord() {
    if (!NOCT_DISCORD_CLIENT_ID || NOCT_DISCORD_CLIENT_ID.indexOf('REMPLACER') !== -1) {
        alert("La connexion Discord n'est pas encore configurée.");
        return;
    }
    const redirectUri = window.location.origin + '/index.html';
    const authUrl = `https://discord.com/api/oauth2/authorize?client_id=${encodeURIComponent(NOCT_DISCORD_CLIENT_ID)}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=identify`;
    window.location.href = authUrl;
}

function noctHandleDiscordRedirect() {
    if (!window.location.hash) return;
    const params = new URLSearchParams(window.location.hash.substring(1));

    if (params.has('error')) {
        console.warn('Connexion Discord annulée ou refusée :', params.get('error'));
        history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
    }

    const accessToken = params.get('access_token');
    if (!accessToken) return;

    fetch('https://discord.com/api/users/@me', {
        headers: { Authorization: `Bearer ${accessToken}` }
    })
        .then(res => res.ok ? res.json() : Promise.reject(res.status))
        .then(user => {
            let avatarUrl = 'img/avatar_default.svg';
            if (user.avatar) {
                const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
                avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}`;
            }
            const userObj = {
                name: user.global_name || user.username || 'Utilisateur Discord',
                avatar: avatarUrl,
                provider: 'Discord'
            };
            localStorage.setItem('noct_user', JSON.stringify(userObj));
            history.replaceState(null, '', window.location.pathname + window.location.search);
            closeAuthModal();
            updateAllVisuals();
        })
        .catch(err => {
            console.error('Connexion Discord impossible :', err);
        });
}
window.addEventListener('load', noctHandleDiscordRedirect);

/* --- VRAIE CONNEXION DEVIANTART (OAuth2 + PKCE, sans serveur) --- */
// Remplacer par le Client ID créé sur deviantart.com/developers/register (type d'application : Public)
const NOCT_DEVIANTART_CLIENT_ID = "85978";

function noctBase64Url(buffer) {
    let binary = '';
    new Uint8Array(buffer).forEach(b => binary += String.fromCharCode(b));
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function noctLoginWithDeviantArt() {
    if (!NOCT_DEVIANTART_CLIENT_ID || NOCT_DEVIANTART_CLIENT_ID.indexOf('REMPLACER') !== -1) {
        alert("La connexion DeviantArt n'est pas encore configurée.");
        return;
    }
    const codeVerifier = noctBase64Url(crypto.getRandomValues(new Uint8Array(64)).buffer);
    const codeChallenge = noctBase64Url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier)));
    const state = noctBase64Url(crypto.getRandomValues(new Uint8Array(16)).buffer);

    sessionStorage.setItem('noct_da_verifier', codeVerifier);
    sessionStorage.setItem('noct_da_state', state);

    const redirectUri = window.location.origin + '/index.html';
    const authUrl = `https://www.deviantart.com/oauth2/authorize?response_type=code&client_id=${encodeURIComponent(NOCT_DEVIANTART_CLIENT_ID)}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=user&state=${encodeURIComponent(state)}&code_challenge=${encodeURIComponent(codeChallenge)}&code_challenge_method=S256`;
    window.location.href = authUrl;
}

async function noctHandleDeviantArtRedirect() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (!code) return;

    const state = params.get('state');
    const savedState = sessionStorage.getItem('noct_da_state');
    const codeVerifier = sessionStorage.getItem('noct_da_verifier');
    sessionStorage.removeItem('noct_da_state');
    sessionStorage.removeItem('noct_da_verifier');
    history.replaceState(null, '', window.location.pathname);

    if (!codeVerifier || !state || state !== savedState) {
        console.warn('Connexion DeviantArt : état invalide, abandon.');
        return;
    }

    const redirectUri = window.location.origin + '/index.html';
    try {
        // L'échange du code se fait côté serveur (fonction Netlify) : DeviantArt refuse ces appels depuis le navigateur (CORS).
        const res = await fetch('/api/deviantart-token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: code, code_verifier: codeVerifier, redirect_uri: redirectUri })
        });
        const user = await res.json();
        if (!res.ok || !user.username) throw new Error(user.error || 'échec de la connexion DeviantArt');

        const userObj = {
            name: user.username,
            avatar: user.usericon || 'img/avatar_default.svg',
            provider: 'DeviantArt'
        };
        localStorage.setItem('noct_user', JSON.stringify(userObj));
        closeAuthModal();
        updateAllVisuals();
    } catch (err) {
        console.error('Connexion DeviantArt impossible :', err);
    }
}
window.addEventListener('load', noctHandleDeviantArtRedirect);
