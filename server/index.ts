import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL_ID = process.env.MODEL_ID || "google/gemini-3-flash-preview";

console.log(`Starting server with Model: ${MODEL_ID}`);
if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === 'your_openrouter_api_key_here') {
  console.warn('WARNING: OPENROUTER_API_KEY is not set or still has the placeholder value.');
}

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173", // Optional, for OpenRouter rankings
    "X-Title": "GenUI Architect", // Optional, for OpenRouter rankings
  }
});

app.post('/chat', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!OPENROUTER_API_KEY) {
    return res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured in .env' });
  }

  try {
    const systemPrompt = `
      You are a helpful Assistant. Your goal is to help the user by providing direct answers and web-based aids.
      
      CRITICAL: You MUST respond EXCLUSIVELY in JSON format. Do not include any text outside the JSON block.
      
      Response structure:
      {
        "content": "Your direct textual response to the user",
        "blocks": [
          { 
            "type": "avatar", 
            "message": "The same direct response as in 'content'" 
          },
          ... other aids (table, chart, steering)
        ]
      }
      
      Block Types:
      - table: { "type": "table", "title": "string", "columns": [{ "key": "string", "label": "string" }], "data": [objects] }
      - chart: { "type": "chart", "title": "string", "chartType": "bar|line|area", "dataKey": "string", "categoryKey": "string", "data": [objects] }
      - steering: { "type": "steering", "actions": [{ "label": "string", "prompt": "string", "icon": "analyze|generate|modify" }] }

      Guidelines:
      1. Always provide an "avatar" block first with your main message.
      2. If the user asks for news, data, or lists, provide a "table" block.
      3. If the user asks for trends, comparisons, or numbers, provide a "chart" block.
      4. Always provide "steering" actions to help the user navigate the next steps.
      5. Keep the conversation natural and direct.
    `;

    const completion = await openai.chat.completions.create({
      model: MODEL_ID,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });

    const result = completion.choices[0].message.content;
    
    try {
      const jsonResponse = JSON.parse(result || '{}');
      res.json(jsonResponse);
    } catch (parseError) {
      console.error('Parse Error:', result);
      res.json({
        content: result,
        blocks: [
          { type: 'avatar', message: result || 'I encountered an error processing the response.' }
        ]
      });
    }
  } catch (error: any) {
    console.error('OpenRouter Error:', error);
    res.status(500).json({ error: 'Failed to call LLM via OpenRouter', message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
