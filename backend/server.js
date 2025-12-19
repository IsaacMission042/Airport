const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory user storage (for demonstration)
const users = [];

// Routes
app.get('/', (req, res) => {
    res.send('Abia Airport Backend is running');
});

app.post('/api/register', (req, res) => {
    const { email, password, name, passportNumber } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = { id: Date.now(), email, password, name, passportNumber };
    users.push(newUser);

    console.log('User registered:', newUser);
    res.status(201).json({ message: 'User registered successfully', user: { id: newUser.id, email: newUser.email, name: newUser.name } });
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful', user: { id: user.id, email: user.email, name: user.name } });
});

app.post('/api/officer-login', (req, res) => {
    const { id, password } = req.body;

    // Hardcoded credentials for specific officer access
    const VALID_OFFICER_ID = "AIA-SECURE-007";
    const VALID_PASSCODE = "DELTA-FORCE-ALPHA";

    if (!id || !password) {
        return res.status(400).json({ message: 'Officer ID and Passcode are required' });
    }

    if (id === VALID_OFFICER_ID && password === VALID_PASSCODE) {
        console.log(`Officer Access Granted: ${id}`);
        return res.json({
            success: true,
            message: 'Access Granted',
            token: 'OFFICER-SECURE-TOKEN-' + Date.now()
        });
    } else {
        console.log(`Officer Access Denied: ${id}`);
        return res.status(401).json({
            success: false,
            message: 'Invalid Officer ID or Passcode'
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
