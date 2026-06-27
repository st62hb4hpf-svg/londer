const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Proxy endpoint — API key lives here on the server, never sent to client
app.post('/api/chat', async (req, res) => {
  const { question, sources } = req.body;
  if (!question || typeof question !== 'string' || question.trim().length === 0) {
    return res.status(400).json({ error: 'No question provided' });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'Server not configured. Add ANTHROPIC_API_KEY in environment.' });
  }

  const activeAIs = Array.isArray(sources) && sources.length > 0 ? sources : ['Claude'];

  const system = `You are Londer, a powerful personal AI intelligence surpassing Siri and Google Assistant.
You have simultaneously queried ${activeAIs.length} world-class AI systems: ${activeAIs.join(', ')}.
Synthesize their collective knowledge into one reliable, well-rounded answer.
Be accurate, insightful, and conversational. Keep it under 4 paragraphs unless the topic demands more.
If factual — be precise. If opinion — present balanced perspectives.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system,
        messages: [{ role: 'user', content: question.trim() }]
      })
    });

    const data = await response.json();
    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }
    const text = (data.content || []).map(b => b.text || '').join('');
    res.json({ answer: text, sources: activeAIs });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reach AI. Try again.' });
  }
});

// Catch-all — serve the app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Londer running on port ${PORT}`));
