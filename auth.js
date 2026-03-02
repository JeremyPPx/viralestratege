// Auth Logic (LocalStorage MVP)

const STORAGE_KEY_USERS = 'viral_users';
const STORAGE_KEY_SESSION = 'viral_session';

document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('authForm');
    const toggleAuth = document.getElementById('toggleAuth');
    const authTitle = document.getElementById('authTitle');
    const submitBtn = document.getElementById('submitBtn');
    const registerFields = document.getElementById('registerFields');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const message = document.getElementById('message');
    const toggleText = document.getElementById('toggleText');

    let isLoginMode = true;

    if (toggleAuth) {
        toggleAuth.addEventListener('click', (e) => {
            e.preventDefault();
            isLoginMode = !isLoginMode;
            updateUI();
        });
    }

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (isLoginMode) {
                handleLogin(email, password);
            } else {
                const confirmPassword = confirmPasswordInput.value;
                handleRegister(email, password, confirmPassword);
            }
        });
    }

    function updateUI() {
        if (isLoginMode) {
            authTitle.innerText = t("login_title");
            submitBtn.innerText = t("login_btn_signin");
            toggleText.innerHTML = t("login_no_account");
            registerFields.classList.add('hidden');
            confirmPasswordInput.required = false;
        } else {
            authTitle.innerText = t("login_register_title");
            submitBtn.innerText = t("login_btn_register");
            toggleText.innerHTML = t("login_has_account");
            registerFields.classList.remove('hidden');
            confirmPasswordInput.required = true;
        }

        // Re-attach event listener to new toggle link
        document.getElementById('toggleAuth').addEventListener('click', (e) => {
            e.preventDefault();
            isLoginMode = !isLoginMode;
            updateUI();
        });

        message.classList.add('hidden');
    }

    function handleLogin(email, password) {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            startSession(user);
        } else {
            showMessage(t("login_error_invalid"), true);
        }
    }

    function handleRegister(email, password, confirmPassword) {
        if (password !== confirmPassword) {
            showMessage(t("login_error_mismatch"), true);
            return;
        }

        if (password.length < 6) {
            showMessage(t("login_error_short"), true);
            return;
        }

        const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS) || '[]');

        if (users.find(u => u.email === email)) {
            showMessage(t("login_error_exists"), true);
            return;
        }

        const newUser = { email, password, createdAt: new Date().toISOString() };
        users.push(newUser);
        localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));

        startSession(newUser);
    }

    function startSession(user) {
        localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify({ email: user.email, token: 'mock-token-' + Date.now() }));
        window.location.href = 'blueprint.html';
    }

    function showMessage(text, isError) {
        message.innerText = text;
        message.className = isError ? 'error-message' : 'success-message';
        message.classList.remove('hidden');
    }
});

// Global Helper to check auth status
function checkAuthStatus() {
    const session = localStorage.getItem(STORAGE_KEY_SESSION);
    if (!session) return false;
    try {
        const parsed = JSON.parse(session);
        return !!parsed.token;
    } catch (e) {
        return false;
    }
}

function logout() {
    localStorage.removeItem(STORAGE_KEY_SESSION);
    window.location.href = 'login.html';
}
