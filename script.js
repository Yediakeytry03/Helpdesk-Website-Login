// Professional PTI Helpdesk Login Portal JavaScript
// Enhanced with corporate-grade features and security

// Global variables
let captchaCode = '';
let loginAttempts = 0;
const maxLoginAttempts = 3;
let currentTheme = 'light';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    generateCaptcha();
    setupEventListeners();
    showWelcomeMessage();
});

// Initialize application
function initializeApp() {
    // Load saved theme
    loadSavedTheme();
    
    // Add entrance animations
    setTimeout(() => {
        document.querySelector('.logo-animation').style.opacity = '1';
    }, 200);
    
    setTimeout(() => {
        document.querySelector('.form-animation').style.opacity = '1';
    }, 400);
    
    setTimeout(() => {
        document.querySelector('.illustration-animation').style.opacity = '1';
    }, 600);
    
    // Check system status
    checkSystemStatus();
    
    // Initialize security features
    initializeSecurity();
}

// Generate random captcha
function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 4; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    captchaCode = result;
    document.getElementById('captchaCode').textContent = result;
    
    // Add visual effect
    const captchaElement = document.getElementById('captchaCode');
    captchaElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        captchaElement.style.transform = 'scale(1)';
    }, 200);
}

// Refresh captcha
function refreshCaptcha() {
    generateCaptcha();
    document.getElementById('captcha').value = '';
    
    // Show refresh feedback
    showNotification('Captcha telah diperbarui', 'info');
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
        `;
    } else {
        passwordInput.type = 'password';
        eyeIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
        `;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form submission
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Real-time input validation
    document.getElementById('username').addEventListener('input', validateUsername);
    document.getElementById('password').addEventListener('input', validatePassword);
    document.getElementById('captcha').addEventListener('input', validateCaptcha);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Theme toggle shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.altKey && e.key === 't') {
            e.preventDefault();
            setTheme(currentTheme === 'light' ? 'dark' : 'light');
        }
    });
    
    // Form field focus effects
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', handleInputFocus);
        input.addEventListener('blur', handleInputBlur);
    });
    
    // Prevent right-click on captcha (security)
    document.getElementById('captchaCode').addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showNotification('Klik untuk refresh captcha', 'info');
    });
}

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    // Check login attempts
    if (loginAttempts >= maxLoginAttempts) {
        showNotification('Terlalu banyak percobaan login. Silakan coba lagi nanti.', 'error');
        return;
    }
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const captcha = document.getElementById('captcha').value.trim().toUpperCase();
    
    // Validate inputs
    if (!validateForm(username, password, captcha)) {
        return;
    }
    
    // Show loading state
    showLoadingState(true);
    
    try {
        // Simulate API call
        await simulateLogin(username, password);
        
        // Success
        showNotification('Login berhasil! Mengalihkan ke dashboard...', 'success');
        
        setTimeout(() => {
            // Redirect to dashboard (simulate)
            showNotification('Selamat datang di Helpdesk PTI Dashboard!', 'success');
        }, 2000);
        
    } catch (error) {
        loginAttempts++;
        showNotification(error.message, 'error');
        generateCaptcha(); // Refresh captcha on failed attempt
        
        if (loginAttempts >= maxLoginAttempts) {
            lockForm();
        }
    } finally {
        showLoadingState(false);
    }
}

// Validate form inputs
function validateForm(username, password, captcha) {
    if (!username) {
        showNotification('Username tidak boleh kosong', 'error');
        document.getElementById('username').focus();
        return false;
    }
    
    if (username.length < 3) {
        showNotification('Username minimal 3 karakter', 'error');
        document.getElementById('username').focus();
        return false;
    }
    
    if (!password) {
        showNotification('Password tidak boleh kosong', 'error');
        document.getElementById('password').focus();
        return false;
    }
    
    if (password.length < 6) {
        showNotification('Password minimal 6 karakter', 'error');
        document.getElementById('password').focus();
        return false;
    }
    
    if (!captcha) {
        showNotification('Captcha tidak boleh kosong', 'error');
        document.getElementById('captcha').focus();
        return false;
    }
    
    if (captcha !== captchaCode) {
        showNotification('Kode captcha salah', 'error');
        document.getElementById('captcha').focus();
        return false;
    }
    
    return true;
}

// Real-time validation functions
function validateUsername(e) {
    const username = e.target.value.trim();
    const field = e.target;
    
    if (username.length > 0 && username.length < 3) {
        setFieldState(field, 'error', 'Username minimal 3 karakter');
    } else if (username.length >= 3) {
        setFieldState(field, 'success', 'Username valid');
    } else {
        setFieldState(field, 'neutral');
    }
}

function validatePassword(e) {
    const password = e.target.value;
    const field = e.target;
    
    if (password.length > 0 && password.length < 6) {
        setFieldState(field, 'error', 'Password minimal 6 karakter');
    } else if (password.length >= 6) {
        const strength = calculatePasswordStrength(password);
        setFieldState(field, strength.level, strength.message);
    } else {
        setFieldState(field, 'neutral');
    }
}

function validateCaptcha(e) {
    const captcha = e.target.value.trim().toUpperCase();
    const field = e.target;
    
    if (captcha.length > 0 && captcha !== captchaCode) {
        setFieldState(field, 'error', 'Kode captcha salah');
    } else if (captcha === captchaCode) {
        setFieldState(field, 'success', 'Captcha benar');
    } else {
        setFieldState(field, 'neutral');
    }
}

// Set field validation state
function setFieldState(field, state, message = '') {
    // Remove existing classes
    field.classList.remove('border-red-300', 'border-green-300', 'border-yellow-300');
    
    // Add appropriate class
    switch (state) {
        case 'error':
            field.classList.add('border-red-300');
            break;
        case 'success':
            field.classList.add('border-green-300');
            break;
        case 'warning':
            field.classList.add('border-yellow-300');
            break;
        default:
            // neutral state - no additional border color
            break;
    }
    
    // Show/hide message (you could implement tooltip here)
    if (message) {
        field.title = message;
    } else {
        field.title = '';
    }
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    
    // Length check
    if (password.length >= 8) score += 2;
    else if (password.length >= 6) score += 1;
    
    // Character variety
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 2;
    
    if (score < 3) {
        return { level: 'error', message: 'Password lemah' };
    } else if (score < 5) {
        return { level: 'warning', message: 'Password sedang' };
    } else {
        return { level: 'success', message: 'Password kuat' };
    }
}

// Simulate login API call
function simulateLogin(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate different scenarios
            if (username === 'admin' && password === 'admin123') {
                resolve({ success: true, user: { username, role: 'admin' } });
            } else if (username === 'user' && password === 'user123') {
                resolve({ success: true, user: { username, role: 'user' } });
            } else {
                reject(new Error('Username atau password salah'));
            }
        }, 1500); // Simulate network delay
    });
}

// Show/hide loading state
function showLoadingState(loading) {
    const loginText = document.getElementById('loginText');
    const loadingText = document.getElementById('loadingText');
    const submitBtn = document.querySelector('button[type="submit"]');
    
    if (loading) {
        loginText.classList.add('hidden');
        loadingText.classList.remove('hidden');
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
    } else {
        loginText.classList.remove('hidden');
        loadingText.classList.add('hidden');
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
    }
}

// Lock form after max attempts
function lockForm() {
    const form = document.getElementById('loginForm');
    const inputs = form.querySelectorAll('input, button');
    
    inputs.forEach(input => {
        input.disabled = true;
        input.classList.add('opacity-50', 'cursor-not-allowed');
    });
    
    showNotification('Form terkunci karena terlalu banyak percobaan login yang gagal', 'error');
    
    // Auto unlock after 5 minutes (for demo purposes)
    setTimeout(() => {
        inputs.forEach(input => {
            input.disabled = false;
            input.classList.remove('opacity-50', 'cursor-not-allowed');
        });
        loginAttempts = 0;
        showNotification('Form telah dibuka kembali', 'info');
    }, 300000); // 5 minutes
}

// Handle input focus effects
function handleInputFocus(e) {
    const field = e.target;
    field.parentElement.classList.add('ring-2', 'ring-pti-blue', 'ring-opacity-20');
}

function handleInputBlur(e) {
    const field = e.target;
    field.parentElement.classList.remove('ring-2', 'ring-pti-blue', 'ring-opacity-20');
}

// Handle keyboard shortcuts
function handleKeyboardShortcuts(e) {
    // Ctrl + Enter to submit form
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
    
    // F5 to refresh captcha
    if (e.key === 'F5') {
        e.preventDefault();
        refreshCaptcha();
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        clearForm();
    }
}

// Clear form
function clearForm() {
    document.getElementById('loginForm').reset();
    generateCaptcha();
    showNotification('Form telah dibersihkan', 'info');
}

// Check system status
function checkSystemStatus() {
    // Simulate system status check
    setTimeout(() => {
        const statusIndicator = document.querySelector('.status-indicator');
        statusIndicator.classList.add('animate-pulse-soft');
        
        // Simulate different status
        const statuses = [
            { text: 'System Status: Online', class: 'text-green-600' },
            { text: 'System Status: Maintenance', class: 'text-yellow-600' },
            { text: 'System Status: Limited', class: 'text-orange-600' }
        ];
        
        const currentStatus = statuses[0]; // Always online for demo
        statusIndicator.querySelector('span').textContent = currentStatus.text;
        statusIndicator.querySelector('span').className = `${currentStatus.class} font-medium`;
    }, 1000);
}

// Initialize security features
function initializeSecurity() {
    // Disable right-click on sensitive elements
    const sensitiveElements = document.querySelectorAll('input[type="password"], #captchaCode');
    sensitiveElements.forEach(element => {
        element.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    
    // Detect developer tools (basic)
    let devtools = { open: false, orientation: null };
    const threshold = 160;
    
    setInterval(() => {
        if (window.outerHeight - window.innerHeight > threshold || 
            window.outerWidth - window.innerWidth > threshold) {
            if (!devtools.open) {
                devtools.open = true;
                console.clear();
                console.log('%cHelpdesk PTI Security Notice', 'color: #00BCD4; font-size: 20px; font-weight: bold;');
                console.log('%cThis is a secure portal. Unauthorized access attempts are logged.', 'color: #666; font-size: 14px;');
            }
        } else {
            devtools.open = false;
        }
    }, 500);
    
    // Session timeout warning
    let sessionTimeout = setTimeout(() => {
        showNotification('Sesi akan berakhir dalam 5 menit karena tidak ada aktivitas', 'warning');
    }, 25 * 60 * 1000); // 25 minutes
    
    // Reset timeout on user activity
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, () => {
            clearTimeout(sessionTimeout);
            sessionTimeout = setTimeout(() => {
                showNotification('Sesi akan berakhir dalam 5 menit karena tidak ada aktivitas', 'warning');
            }, 25 * 60 * 1000);
        }, true);
    });
}

// Enhanced notification system
function showNotification(message, type = 'info', duration = 5000) {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    
    const icons = {
        success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>`,
        error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>`,
        warning: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>`,
        info: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
               </svg>`
    };
    
    const colors = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800'
    };
    
    notification.className = `glass-card rounded-xl p-4 border-l-4 ${colors[type]} transform translate-x-full transition-all duration-300 max-w-sm`;
    notification.innerHTML = `
        <div class="flex items-start space-x-3">
            <div class="flex-shrink-0">
                ${icons[type]}
            </div>
            <div class="flex-1">
                <p class="text-sm font-medium">${message}</p>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="flex-shrink-0 ml-2">
                <svg class="w-4 h-4 opacity-60 hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Show welcome message
function showWelcomeMessage() {
    setTimeout(() => {
        showNotification('Selamat datang di Portal Helpdesk PTI Professional', 'info', 4000);
    }, 1500);
    
    // Show demo credentials after welcome
    setTimeout(() => {
        showNotification('Demo: gunakan "admin/admin123" atau "user/user123"', 'info', 6000);
    }, 6000);
    
    // Show theme shortcut tip
    setTimeout(() => {
        showNotification('Tip: Tekan Alt+T untuk toggle tema', 'info', 4000);
    }, 10000);
}

// Theme Management Functions
function setTheme(theme) {
    currentTheme = theme;
    const body = document.body;
    
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        body.classList.remove('bg-gradient-to-br', 'from-slate-50', 'via-blue-50', 'to-cyan-50');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('bg-gradient-to-br', 'from-slate-50', 'via-blue-50', 'to-cyan-50');
    }
    
    updateThemeButtons();
    saveTheme(theme);
    
    // Show theme change notification
    showNotification(`Tema ${theme === 'dark' ? 'gelap' : 'terang'} diaktifkan`, 'info', 2000);
}

function updateThemeButtons() {
    const lightBtn = document.getElementById('lightBtn');
    const darkBtn = document.getElementById('darkBtn');
    
    if (currentTheme === 'dark') {
        // Dark mode active
        lightBtn.className = 'theme-toggle p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300';
        lightBtn.querySelector('svg').className = 'w-5 h-5 text-yellow-400';
        
        darkBtn.className = 'theme-toggle p-3 rounded-full bg-indigo-500/30 backdrop-blur-md border border-indigo-400/50 shadow-lg shadow-indigo-400/20 scale-110 transition-all duration-300';
        darkBtn.querySelector('svg').className = 'w-5 h-5 text-slate-200';
    } else {
        // Light mode active
        lightBtn.className = 'theme-toggle p-3 rounded-full bg-yellow-400/30 backdrop-blur-md border border-yellow-400/50 shadow-lg shadow-yellow-400/20 scale-110 transition-all duration-300';
        lightBtn.querySelector('svg').className = 'w-5 h-5 text-yellow-600';
        
        darkBtn.className = 'theme-toggle p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300';
        darkBtn.querySelector('svg').className = 'w-5 h-5 text-slate-400';
    }
}

function saveTheme(theme) {
    localStorage.setItem('pti-helpdesk-theme', theme);
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('pti-helpdesk-theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // Default to light theme
        setTheme('light');
    }
}

// Auto theme based on system preference
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    } else {
        setTheme('light');
    }
}

// Listen for system theme changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('pti-helpdesk-theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// Add some professional touches
document.addEventListener('DOMContentLoaded', function() {
    // Add subtle animations to floating shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 0.5}s`;
        shape.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.opacity = currentTheme === 'dark' ? '0.1' : '0.2';
        });
        shape.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.opacity = currentTheme === 'dark' ? '0.05' : '0.1';
        });
    });
    
    // Add professional loading effect to page
    const body = document.body;
    body.style.opacity = '0';
    setTimeout(() => {
        body.style.transition = 'opacity 0.5s ease-in-out';
        body.style.opacity = '1';
    }, 100);
});