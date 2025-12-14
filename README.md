# 🔐 Role-Based Access Control System Using JSON Web Tokens (JWT)

A modern, production-ready implementation of Role-Based Access Control (RBAC) using JSON Web Tokens (JWT) in a Node.js application. Features a stunning **CRED-inspired dark UI** with glassmorphism effects and comprehensive authentication system.

## ✨ Features

### 🎨 Modern UI/UX
- **CRED-Inspired Design** - Dark theme with vibrant gradients (purple to pink)
- **Glassmorphism Effects** - Backdrop blur and transparency for premium feel
- **Animated Backgrounds** - Smooth gradient shifts and transitions
- **Distinct Form Designs** - Visually different login and signup experiences
- **Password Visibility Toggle** - Eye icon to show/hide passwords
- **Responsive Design** - Works seamlessly on all devices

### 🔒 Authentication & Security
- **JWT-based Authentication** - Secure token-based authentication
- **User Registration** - Create new user accounts with validation
- **Password Visibility Controls** - Toggle password visibility
- **Token Expiration** - Tokens expire after 1 hour
- **Role-Based Authorization** - Middleware validates user roles
- **Secure Error Handling** - No sensitive information leaked

### 👥 User Management
- **Three User Roles** - Admin, Manager, and User
- **Pre-defined Admin/Manager** - Secure pre-configured accounts
- **User Self-Registration** - New users can create accounts (user role only)
- **Protected Routes** - Different access levels per role

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   node server.js
   ```

3. **Open your browser:**
   - Navigate to: `http://localhost:3000`
   - Experience the beautiful CRED-inspired UI!

## 🎭 User Interface Features

### Login Page
- **Lock Icon** with pulsing animation
- **Blue/Purple Gradient** theme
- "Welcome Back" greeting
- Smooth form transitions

### Signup Page
- **Sparkle Icon** with bouncing animation
- **Pink/Red Gradient** theme
- "Join Us" greeting
- Automatic login after registration

### Common Features
- Password visibility toggle (eye icon)
- Real-time form validation
- Error/success messages with animations
- Glassmorphism card effects
- Responsive layout for mobile devices

## 👤 User Accounts

### Pre-Configured Users (Login Only)

| Username | Password    | Role    | Access Level |
|----------|------------|---------|--------------|
| admin    | admin123   | admin   | Full access  |
| manager  | manager123 | manager | Manager + User routes |
| user     | user123    | user    | User routes only |

### New User Registration
- Click "Sign up" to create a new account
- All registered users are assigned the **"user"** role
- Admin and Manager roles are pre-defined and cannot be created via registration
- Automatic login after successful registration

## 🔌 API Endpoints

### Authentication
- **POST** `/login` - Login with username and password to get JWT token
- **POST** `/register` - Create a new user account (user role only)

### Protected Routes
- **GET** `/admin` - Admin only route
- **GET** `/manager` - Manager and Admin access
- **GET** `/user` - All authenticated users
- **GET** `/public` - Public route (no authentication required)

## 🧪 Testing the System

### Via Web Interface (Recommended)
1. Open `http://localhost:3000`
2. Try logging in with pre-configured users
3. Test route access with different roles
4. Create a new account via signup
5. View and copy JWT tokens
6. Test different route permissions

### Via API/Postman/cURL

#### 1. Register a New User

**POST** `http://localhost:3000/register`
```json
{
  "username": "newuser",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "username": "newuser",
  "role": "user"
}
```

#### 2. Login (Get JWT Token)

**POST** `http://localhost:3000/login`
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin"
}
```

#### 3. Access Protected Routes

**GET** `http://localhost:3000/admin`

Headers: `Authorization: Bearer YOUR_JWT_TOKEN`

## 👥 Test User Credentials

## 🛡️ Access Control Rules

| Role    | /public | /user | /manager | /admin |
|---------|---------|-------|----------|--------|
| Admin   | ✅      | ✅    | ✅       | ✅     |
| Manager | ✅      | ✅    | ✅       | ❌     |
| User    | ✅      | ✅    | ❌       | ❌     |
| Guest   | ✅      | ❌    | ❌       | ❌     |

**Detailed Rules:**

1. **Admin Role:**
   - Full system access
   - Can access all routes (`/admin`, `/manager`, `/user`, `/public`)
   🔒 Security Features

- **JWT Authentication:** Secure token-based authentication
- **Password Hashing:** Bcrypt password hashing (ready for implementation)
- **Token Expiration:** Tokens expire after 1 hour
- **Role-Based Authorization:** Middleware validates user roles
- **CORS Support:** Configured for frontend-backend communication
- **Secure Error Messages:** No sensitive information leaked in errors
- **Authentication Logging:** Detailed server logs for debugging
   - Can access `/manager`, `/user`, and `/public` routes
   - Cannot access `/admin` route

3. **User Role:**
   - Basic authenticated access
   - Can only access `/user` and `/public` routes
   - Cannot access `/manager` or `/admin` routes

4. **Guest (Not Authenticated):**
   - Can only access `/public` route
   - Must login to access other route Bearer YOUR_JWT_TOKEN`

**cURL:**
```bash
curl http://localhost:3000/admin \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Success Response:**
```json
{
  "message": "Admin route accessed successfully",
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "message": "Access denied: Insufficient permissions",
  "required": ["admin"],
  "your_role": "manager"
}
```
## 📁 Project Structure

```
acm/
├── public/
│   ├── index.html      # Modern CRED-inspired UI with login/signup forms
│   ├── styles.css      # Dark theme with glassmorphism effects
│   └── script.js       # Frontend logic, API calls, and form handling
├── server.js           # Express server with JWT auth and registration
├── package.json        # Project dependencies and scripts
├── test-hash.js        # Password hashing utility (bcrypt)
└── README.md          # Project documentation
```

## 🎨 Design System

### Color Palette
- **Background**: Deep black (#0f0f0f) with animated gradients
- **Primary Gradient**: Purple to Pink (#6c63ff → #ff4081)
- **Login Theme**: Blue/Purple (#667eea → #764ba2)
- **Signup Theme**: Pink/Red (#f093fb → #f5576c)
- **Success**: Green (#10b981)
- **Error**: Red (#ef4444)

### Key Design Elements
- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Animations**: Pulse, bounce, fade, and gradient shift effects
- **Typography**: Gilroy-inspired modern sans-serif
- **Icons**: Emojis for quick visual recognition
- **Gradients**: Linear gradients for buttons and text

## 📊 HTTP Status Codes

The API returns appropriate HTTP status codes:

| Code | Meaning | When It Happens |
|------|---------|-----------------|
| 200  | Success | Request completed successfully |
| 401  | Unauthorized | Authentication failed (invalid credentials or missing token) |
| 403  | Forbidden | Authorization failed (insufficient permissions for role) |
| 500  | Server Error | Internal server error |

## 🧪 Testing Scenarios

### Registration Testing
- ✅ Create new user with unique username
- ❌ Attempt to register with existing username (should fail)
- ✅ Auto-login after successful registration
- ✅ Verify new user has "user" role

### Authentication Testing
- ✅ Valid login credentials
- ❌ Invalid password
- ❌ Non-existent user
- ❌ Token expiration (after 1 hour)
- ❌ Missing authentication token
- ✅ Password visibility toggle works
- ✅ Form switching (login ↔ signup)

### Authorization Testing
- ✅ Admin accessing admin route
- ❌ Manager accessing admin route (should fail)
- ✅ Manager accessing manager route
- ❌ User accessing manager route (should fail)
- ✅ User accessing user route
- ✅ Anyone accessing public route

### UI/UX Testing
- ✅ Smooth form transitions
- ✅ Animations working (pulse, bounce, fade)
- ✅ Responsive on mobile devices
- ✅ Password visibility toggle
- ✅ Copy JWT token functionality
- ✅ Error/success messages display correctly

## 📝 Server Logging

The server provides detailed console logging for:
- 🔐 Login attempts with username
- ✅ Successful authentications
- ❌ Failed login attempts
- 🔒 Authorization checks
- 👤 User role verification
- 🎯 Access control decisions
- 🔑 Token generation

Example log output:
```
🔐 Login Attempt
------------------------
Username: admin
Password: [HIDDEN]
✅ Login Successful!
Role: admin
Token Generated: eyJhbGciOiJIUzI1NiIs...
------------------------

🔒 Authorization Check
------------------------
User: admin
User Role: admin
Required Roles: [ 'admin' ]
✅ Access Granted
------------------------
```

## 🚀 Production Deployment Tips

1. **Environment Variables:**
   - Store JWT_SECRET in environment variables
   - Never commit secrets to version control

2. **HTTPS:**
   - Use HTTPS in production for secure token transmission
   - Configure SSL/TLS certificates

3. **Token Storage:**
   - Store tokens in httpOnly cookies for better security
   - Consider refresh token implementation

4. **Rate Limiting:**
   - Add rate limiting to prevent brute force attacks
   - Use packages like `express-rate-limit`

5. **Database:**
   - Replace in-memory user array with a database
   - Use MongoDB, PostgreSQL, or MySQL

6. **Password Hashing:**
   - Passwords are ready for bcrypt hashing
   - Increase salt rounds in production (current: 10)

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **jsonwebtoken** - JWT implementation
- **bcryptjs** - Password hashing (ready for implementation)
- **body-parser** - Request body parsing
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Advanced styling (gradients, animations, glassmorphism)
- **Vanilla JavaScript** - Modern ES6+ features
- **Fetch API** - Async HTTP requests
- **CSS Animations** - Keyframe animations (pulse, bounce, fade)
- **Responsive Design** - Mobile-first approach

### Design Inspiration
- **CRED App** - Dark theme and gradient aesthetics
- **Glassmorphism** - Modern UI trend with frosted glass effects
- **Neumorphism Elements** - Soft shadows and depth

## 📖 Learning Resources

- [JWT.io](https://jwt.io/) - Learn about JSON Web Tokens
- [Express.js Documentation](https://expressjs.com/) - Express framework
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) - Security best practices

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📸 Screenshots

### Login Page
- Dark CRED-inspired theme
- Lock icon with pulsing animation
- Blue/purple gradient button
- Password visibility toggle

### Signup Page  
- Pink/red gradient theme
- Sparkle icon with bouncing animation
- Clean, minimal form design
- Automatic role assignment

### Dashboard
- JWT token display with copy functionality
- Protected route testing interface
- Access control matrix visualization
- User role badge display

## ⚠️ Important Notes

### Development Status
- ✅ Fully functional authentication system
- ✅ Modern, production-quality UI
- ⚠️ In-memory user storage (use database for production)
- ⚠️ JWT secret should be in environment variables
- ⚠️ Additional security measures needed for production

### Security Considerations
- JWT secret key should be moved to environment variables
- Consider implementing refresh tokens for better UX
- Add input validation and sanitization
- Implement rate limiting to prevent brute force attacks
- Use HTTPS in production
- Store tokens in httpOnly cookies
- Add CSRF protection
- Implement password strength requirements

### Production Deployment Checklist
- [ ] Move JWT_SECRET to environment variables
- [ ] Set up a database (MongoDB/PostgreSQL)
- [ ] Implement password hashing (bcrypt ready)
- [ ] Add rate limiting middleware
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure proper CORS policies
- [ ] Add request validation
- [ ] Implement refresh tokens
- [ ] Set up monitoring and logging
- [ ] Add comprehensive error handling

## 🎯 Future Enhancements

- [ ] Email verification for new accounts
- [ ] Password reset functionality
- [ ] Two-factor authentication (2FA)
- [ ] User profile management
- [ ] Admin panel for user management
- [ ] Activity logs and audit trails
- [ ] Session management
- [ ] Remember me functionality
- [ ] Social login integration
- [ ] Advanced role permissions

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

This project is open source and available for educational purposes.