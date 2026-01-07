import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Mock login endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    // Simple demo logic: role is based on username
    if (!username || !password) {
        return res.status(400).json({ error: 'Missing credentials' });
    }

    let role = 'guest';
    if (username === 'admin') role = 'admin';
    else if (username === 'manager') role = 'manager';
    else if (username === 'staff') role = 'staff';

    // Respond with token + role
    res.json({
        token: `token-${username}-${Date.now()}`,
        role,
    });
});

// Start server on port 4000
app.listen(4000, () => {
    console.log('Auth server running at http://localhost:4000');
});
