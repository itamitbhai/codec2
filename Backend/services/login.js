app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  // Dummy check – replace with DB lookup and hashing
  if (email === 'yadavamit57354@gmail.com' && password === '@Amit123') {
    return res.json({ token: 'mock-jwt-token' });
  }

  return res.status(401).json({ message: 'Invalid credentials' });
});
