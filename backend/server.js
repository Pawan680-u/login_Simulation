const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Hardcoded user credentials
const user = {
  username: "admin",
  password: "1234"
};

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Check if credentials match
  if (username === user.username && password === user.password) {
    res.json({
      success: true,
      message: "Login successful!"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid credentials"
    });
  }
});

// Health check route
app.get('/', (req, res) => {
  res.json({ message: "Login Simulation API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});