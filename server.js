const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Define valid test users
const validUsers = [
  {
    username: 'user@example.com',
    password: 'pass_word-123',
    role: 'user',
  },
  {
    username: 'admin@example.com',
    password: 'admin_pass-123',
    role: 'admin',
  },
  {
    username: 'test@test.com',
    password: 'test_pass-456',
    role: 'user',
  },
];

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Routes
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  console.log('Login attempt:', { username, password });

  // Validate username exists
  if (!username || username.trim() === '') {
    return res.status(400).json({ 
      error: 'Username is required' 
    });
  }

  // Validate username length
  if (username.length > 25) {
    return res.status(400).json({ 
      error: 'Username must not exceed 25 characters' 
    });
  }

  // Validate email format - MUST have @ symbol
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(username)) {
    return res.status(400).json({ 
      error: 'Username must be a valid email address (must contain @)' 
    });
  }

  // Validate password exists
  if (!password || password.trim() === '') {
    return res.status(400).json({ 
      error: 'Password is required' 
    });
  }

  // Validate password length
  if (password.length > 25) {
    return res.status(400).json({ 
      error: 'Password must not exceed 25 characters' 
    });
  }

  // Validate password special characters (only _ and -)
  const validPasswordRegex = /^[a-zA-Z0-9_-]*$/;
  if (!validPasswordRegex.test(password)) {
    return res.status(400).json({ 
      error: 'Password can only contain alphanumeric characters, _ and -' 
    });
  }

  // Check if user exists in validUsers array
  const user = validUsers.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    console.log('Login successful for:', username);
    return res.status(200).json({ 
      success: true, 
      message: 'Login successful',
      redirect: '/dashboard',
      user: {
        username: user.username,
        role: user.role,
      }
    });
  }

  // Invalid credentials
  console.log('Invalid credentials for:', username);
  return res.status(401).json({ 
    error: 'Invalid credentials' 
  });
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('\nValid test credentials:');
  validUsers.forEach(user => {
    console.log(`- ${user.username} / ${user.password}`);
  });
});