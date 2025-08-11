const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;

const SECRET_KEY = 'your_super_secret_key'; 

// Enable CORS
app.use(cors());
app.use(express.json());


// Sample users (replace with DB in production)
const users = [
    { username: 'student1', password: bcrypt.hashSync('pass123', 10), role: 'student' },
    { username: 'alumni1', password: bcrypt.hashSync('pass456', 10), role: 'alumni' },
    { username: 'admin1', password: bcrypt.hashSync('adminpass', 10), role: 'admin' }
];


// Sample data for reports
const institutionReports = {
    "Institution A": [
        { course: "Sports activities", grade: "A", file: "report_a.pdf" },
        { course: "Curriculum", grade: "B+", file: "report_a_curriculum.pdf" },
        { course: "Annual fests and others", grade: "A-", file: "report_a_fests.pdf" }
    ],
    "Institution B": [
        { course: "Sports Activities", grade: "B", file: "report_b.pdf" },
        { course: "Curriculum", grade: "A", file: "report_b_curriculum.pdf" },
        { course: "Annual fests and others", grade: "B+", file: "report_b_fests.pdf" }
    ],
    "Institution C": [
        { course: "Sports activities", grade: "C+", file: "report_c.pdf" },
        { course: "Curriculum", grade: "B-", file: "report_c_curriculum.pdf" },
        { course: "Annual fests and others", grade: "A", file: "report_c_fests.pdf" }
    ]
};

// 🔐 Middleware to authenticate JWT token
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// 🎯 Role-based access middleware
function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied' });
        }
        next();
    };
}

// 🧾 Login route
app.post('/login', async (req, res) => {
    console.log(req.body); 
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ username: user.username, role: user.role }, SECRET_KEY, { expiresIn: '1h' });

    res.json({ token, user: { username: user.username, role: user.role } });
});


// Endpoint to get reports
app.get('/api/reports/:institution',  authenticateToken, authorizeRoles('student','alumni','admin'), (req, res) => {
    const institution = req.params.institution;
    if (institutionReports[institution]) {
        res.json(institutionReports[institution]);
    } else {
        res.status(404).json({ message: 'Institution not found' });
    }
});
const fullPath = path.join(__dirname, 'reports');
console.log('Serving reports from:', fullPath);


// Start the server
app.use(express.static(path.join(__dirname, '../public')));
// Serve report files
app.use('/reports', express.static(path.join(__dirname, 'reports')));



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
