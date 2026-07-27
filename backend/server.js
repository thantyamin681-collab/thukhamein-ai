const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const SECRET_KEY = "thukhamein_secret_key"; // လက်တွေ့မှာ .env ဖိုင်ထဲထည့်ပါ

// Login Endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  // ပရောဂျက်စတင်ချိန်အတွက် Dummy Admin account သုံးထားပါသည်
  if (username === "admin" && password === "admin123") {
    const token = jwt.sign({ username, role: "admin" }, SECRET_KEY, { expiresIn: '1h' });
    return res.json({ success: true, token });
  }

  res.status(401).json({ success: false, message: "Username သို့မဟုတ် Password မှားယွင်းနေပါသည်!" });
});

// Protected Route Middleware Example
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

app.listen(5000, () => console.log('Backend running on port 5000'));