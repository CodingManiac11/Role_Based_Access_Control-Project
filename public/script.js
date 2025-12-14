// API Base URL
const API_URL = 'http://localhost:3000';

// Store JWT token and user info
let currentToken = null;
let currentUser = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in (from session storage)
    const savedToken = sessionStorage.getItem('jwt_token');
    const savedUser = sessionStorage.getItem('user_info');
    
    if (savedToken && savedUser) {
        currentToken = savedToken;
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
    
    // Setup forms
    document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
    document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
    
    // Setup form switching
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });
    
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });
});

// Form switching functions
function showRegisterForm() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.add('active');
}

function showLoginForm() {
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
}

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    await login(username, password);
}

// Handle register form submission
async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const role = 'user'; // Default to user role for all registrations
    
    await register(username, password, role);
}

// Register API call
async function register(username, password, role) {
    const messageDiv = document.getElementById('registerMessage');
    messageDiv.style.display = 'none';
    
    // Validate inputs
    if (!username || !password) {
        showMessage(messageDiv, 'Username and password are required', 'error');
        return;
    }
    
    try {
        console.log('Attempting registration:', { username, role });
        console.log('API URL:', `${API_URL}/register`);
        
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password, role })
        });
        
        console.log('Response status:', response.status);
        
        const data = await response.json();
        console.log('Response data:', data);
        
        if (response.ok) {
            showMessage(messageDiv, 'Account created! Logging you in...', 'success');
            
            // Auto-login after successful registration
            setTimeout(() => {
                document.getElementById('registerFormElement').reset();
                login(username, password);
            }, 1000);
        } else {
            showMessage(messageDiv, data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error details:', error);
        showMessage(messageDiv, `Connection error: ${error.message}. Check if server is running on port 3000.`, 'error');
    }
}

// Login API call
async function login(username, password) {
    const messageDiv = document.getElementById('loginMessage');
    messageDiv.style.display = 'none';
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store token and user info
            currentToken = data.token;
            currentUser = {
                username: username,
                role: data.role
            };
            
            // Save to session storage
            sessionStorage.setItem('jwt_token', currentToken);
            sessionStorage.setItem('user_info', JSON.stringify(currentUser));
            
            // Show success message briefly
            showMessage(messageDiv, 'Login successful! Redirecting...', 'success');
            
            // Transition to dashboard
            setTimeout(showDashboard, 1000);
        } else {
            showMessage(messageDiv, data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showMessage(messageDiv, 'Connection error. Is the server running?', 'error');
        console.error('Login error:', error);
    }
}

// Show dashboard
function showDashboard() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('dashboardSection').style.display = 'block';
    
    // Update user info
    document.getElementById('currentUsername').textContent = currentUser.username;
    
    const rolebadge = document.getElementById('currentRole');
    rolebadge.textContent = currentUser.role;
    rolebadge.className = `badge badge-${currentUser.role}`;
    
    // Display token (shortened for display)
    document.getElementById('tokenDisplay').textContent = currentToken;
    
    // Clear any previous route responses
    clearRouteResponses();
}

// Logout
function logout() {
    currentToken = null;
    currentUser = null;
    sessionStorage.removeItem('jwt_token');
    sessionStorage.removeItem('user_info');
    
    document.getElementById('dashboardSection').style.display = 'none';
    document.getElementById('authSection').style.display = 'flex';
    
    // Reset forms
    document.getElementById('loginFormElement').reset();
    document.getElementById('registerFormElement').reset();
    
    // Show login form
    showLoginForm();
    clearRouteResponses();
}

// Test a protected route
async function testRoute(endpoint, routeId) {
    const responseDiv = document.getElementById(`response-${routeId}`);
    responseDiv.style.display = 'none';
    
    try {
        // For public route, don't send token
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (endpoint !== '/public') {
            headers['Authorization'] = `Bearer ${currentToken}`;
        }
        
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'GET',
            headers: headers
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showRouteResponse(responseDiv, 'success', data);
        } else {
            showRouteResponse(responseDiv, 'error', data);
        }
    } catch (error) {
        showRouteResponse(responseDiv, 'error', { 
            message: 'Connection error',
            error: error.message 
        });
        console.error('Route test error:', error);
    }
}

// Show route response
function showRouteResponse(element, type, data) {
    element.className = `route-response ${type}`;
    element.style.display = 'block';
    
    const icon = type === 'success' ? '✓' : '✗';
    const title = type === 'success' ? 'Success' : 'Access Denied';
    
    element.innerHTML = `
        <strong>${icon} ${title}</strong>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
}

// Clear all route responses
function clearRouteResponses() {
    const responses = document.querySelectorAll('.route-response');
    responses.forEach(response => {
        response.style.display = 'none';
    });
}

// Show message
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = 'block';
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = event.target.closest('.toggle-password');
    const icon = button.querySelector('.eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '👁️‍🗨️';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
}

// Copy token to clipboard
async function copyToken(event) {
    if (!event) {
        event = window.event;
    }
    
    const button = event.target || event.srcElement;
    
    try {
        await navigator.clipboard.writeText(currentToken);
        
        const originalText = button.textContent;
        const originalBg = button.style.background;
        
        button.textContent = '✓ Copied!';
        button.style.background = 'rgba(16, 185, 129, 0.3)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = originalBg;
        }, 2000);
    } catch (error) {
        alert('Failed to copy token. Please copy manually.');
        console.error('Copy error:', error);
    }
}
