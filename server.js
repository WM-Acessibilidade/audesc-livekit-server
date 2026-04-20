const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');

const app = express();
app.use(cors());

const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;

const PORT = process.env.PORT || 3000;

app.get('/token', async (req, res) => {
  try {
    const room = req.query.room || 'audesc-room';
    const identity = req.query.identity || 'user';
    const role = req.query.role || 'receiver';

    const at = new AccessToken(API_KEY, API_SECRET, {
      identity,
    });

    at.addGrant({
      roomJoin: true,
      room,
      canPublish: role === 'transmitter',
      canSubscribe: true,
    });

    const token = await at.toJwt();
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao gerar token' });
  }
});

app.get('/', (req, res) => {
  res.send('Audesc token server online');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
