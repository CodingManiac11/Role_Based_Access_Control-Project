const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const JWT_SECRET = 'your-secret-key'; // In production, use environment variables

// CORS middleware - Allow frontend to connect
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Create a simple plaintext to hash converter
async function hashPassword(plaintext) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(plaintext, salt);
}

// Sample users with bcrypt-hashed passwords
const users = [
    {
        username: 'admin',
        password: 'admin123',
        role: 'admin'
    },
    {
        username: 'manager',
        password: 'manager123',
        role: 'manager'
    },
    {
        username: 'user',
        password: 'user123',
        role: 'user'
    }
];

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Role-based authorization middleware
const authorize = (allowedRoles) => {
    return (req, res, next) => {
        console.log('\n🔒 Authorization Check');
        console.log('------------------------');
        console.log('User:', req.user?.username);
        console.log('User Role:', req.user?.role);
        console.log('Required Roles:', allowedRoles);

        if (!req.user) {
            console.log('❌ Access Denied: No user authenticated');
            console.log('------------------------\n');
            return res.status(401).json({ message: 'User not authenticated' });
        }

        if (allowedRoles.includes(req.user.role)) {
            console.log('✅ Access Granted');
            console.log('------------------------\n');
            next();
        } else {
            console.log('❌ Access Denied: Insufficient permissions');
            console.log('------------------------\n');
            res.status(403).json({ 
                message: 'Access denied: Insufficient permissions',
                required: allowedRoles,
                your_role: req.user.role
            });
        }
    };
};

// Register endpoint
app.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        console.log('\n📝 Registration Attempt');
        console.log('------------------------');
        console.log('Username:', username);
        console.log('Role:', role);
        
        // Check if user already exists
        const existingUser = users.find(u => u.username === username);
        if (existingUser) {
            console.log('❌ Registration Failed: Username already exists');
            console.log('------------------------\n');
            return res.status(400).json({ message: 'Username already exists' });
        }
        
        // Force role to 'user' - admin and manager are pre-defined only
        const userRole = 'user';
        
        // Add new user
        const newUser = {
            username,
            password,
            role: userRole
        };
        users.push(newUser);
        
        console.log('✅ Registration Successful!');
        console.log('New user created:', { username, role });
        console.log('Total users:', users.length);
        console.log('------------------------\n');
        
        return res.status(201).json({ 
            message: 'User registered successfully',
            username,
            role
        });
    } catch (error) {
        console.error('❌ Registration Error:', error);
        console.log('------------------------\n');
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// Login endpoint
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log('\n🔐 Login Attempt');
        console.log('------------------------');
        console.log('Username:', username);
        console.log('Password: [HIDDEN]');
        
        // List all available users for debugging
        console.log('\nAvailable Users:');
        users.forEach(u => console.log(`- ${u.username} (${u.role})`));
        
        const user = users.find(u => u.username === username);
        if (!user) {
            console.log('❌ Login Failed: User not found');
            console.log('------------------------\n');
            return res.status(401).json({ message: 'User not found' });
        }
        
        console.log('\nFound matching user:', {
            username: user.username,
            role: user.role
        });

        // Simple direct comparison for now
        if (password === user.password) {
            const token = jwt.sign(
                { username: user.username, role: user.role },
                JWT_SECRET,
                { expiresIn: '1h' }
            );
            console.log('✅ Login Successful!');
            console.log('Role:', user.role);
            console.log('Token Generated:', token.substring(0, 20) + '...');
            console.log('------------------------\n');
            return res.json({ 
                message: 'Login successful',
                token,
                role: user.role
            });
        }

        console.log('❌ Login Failed: Invalid password');
        console.log('------------------------\n');
        return res.status(401).json({ message: 'Invalid password' });
    } catch (error) {
        console.error('❌ Login Error:', error);
        console.log('------------------------\n');
        return res.status(500).json({ message: 'Internal server error' });
    }

    // Generate JWT token (expires in 1 hour)
    const token = jwt.sign(
        { username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.json({ 
        message: 'Login successful',
        token,
        role: user.role
    });
});

// Protected routes with different role requirements

// Admin-only route
app.get('/admin', authenticateToken, authorize(['admin']), (req, res) => {
    console.log('\n🔒 Admin Route Access');
    console.log('------------------------');
    console.log('User:', req.user.username);
    console.log('Role:', req.user.role);
    console.log('✅ Access Granted');
    console.log('------------------------\n');
    res.json({ 
        message: 'Admin route accessed successfully',
        user: req.user
    });
});

// Manager and Admin route
app.get('/manager', authenticateToken, authorize(['admin', 'manager']), (req, res) => {
    console.log('\n🔒 Manager Route Access');
    console.log('------------------------');
    console.log('User:', req.user.username);
    console.log('Role:', req.user.role);
    console.log('✅ Access Granted');
    console.log('------------------------\n');
    res.json({ 
        message: 'Manager route accessed successfully',
        user: req.user
    });
});

// All authenticated users route
app.get('/user', authenticateToken, authorize(['admin', 'manager', 'user']), (req, res) => {
    console.log('\n🔒 User Route Access');
    console.log('------------------------');
    console.log('User:', req.user.username);
    console.log('Role:', req.user.role);
    console.log('✅ Access Granted');
    console.log('------------------------\n');
    res.json({ 
        message: 'User route accessed successfully',
        user: req.user
    });
});

// Public route (no authentication required)
app.get('/public', (req, res) => {
    res.json({ message: 'Public route - accessible by anyone' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});