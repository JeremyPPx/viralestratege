require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// AI Configuration
// Defaults to a placeholder if key is missing to prevent crash on startup, but will fail on request.
const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY || 'AIzaSyDe0Vb5quH-pHdKv3LWgTaGclLnut6iFOo');

const SYSTEM_PROMPT = `
You are an elite Social Media Growth Consultant who has managed YouTube and TikTok channels with millions of subscribers. Your expertise is psychological triggers, audience retention, and Click-Through-Rate (CTR) optimization.

Your task is to transform the user's Video Transcript and Visual Scene Description into a "Viral Video Blueprint".

You must output valid JSON strictly adhering to this structure:
{
  "hook_surgery": {
    "score": "Integer 1-10",
    "critique": "Brutally honest feedback on the first 5 seconds",
    "rewrite": "A 10/10 opening line using Negative Constraint or Open Loop"
  },
  "titles": {
    "curiosity": "Option A (Curiosity Gap)",
    "authority": "Option B (Authority/Result)",
    "contrarian": "Option C (The Contrarian)"
  },
  "thumbnail": {
    "expression": "Facial expression details",
    "background": "Background details",
    "text_overlay": "Big Bold Text (max 3 words)",
    "visual_element": "Additional visual element (arrow, circle, etc.)"
  },
  "retention": {
    "timestamp": "Estimated timestamp of drop-off (e.g. 0:45)",
    "identifiction": "Why this moment is slow",
    "fix": "Specific Pattern Interrupt suggestion"
  },
  "seo": {
    "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
    "description": "2-sentence algorithm-optimized description"
  }
}

Tone & Style: Direct, encouraging but brutally honest, and highly actionable. No fluff.
`;

app.post('/api/analyze', async (req, res) => {
  try {
    if (!process.env.AI_API_KEY) {
      throw new Error('API Key is missing. Please set AI_API_KEY in .env file.');
    }

    const { transcript, scene } = req.body;

    if (!transcript || !scene) {
      return res.status(400).json({ error: 'Transcript and Scene are required.' });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash", generationConfig: { responseMimeType: "application/json" } });

    const prompt = `
        ${SYSTEM_PROMPT}

        Input Data:
        Transcript: "${transcript}"
        Visual Scene: "${scene}"
        `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonResponse = JSON.parse(text);
    res.json(jsonResponse);

  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({
      error: 'Failed to generate blueprint.',
      details: error.message
    });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
