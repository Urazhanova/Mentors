import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import { PROMPTS } from './prompts';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    console.log('Body:', JSON.stringify(req.body).substring(0, 100) + '...');
    next();
});

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    console.error("CRITICAL: OPENAI_API_KEY is not defined in .env");
    process.exit(1);
}

const openai = new OpenAI({
    apiKey: apiKey,
});

// Map character IDs to their Prompt Keys
const CHAR_PROMPT_MAP: Record<string, string> = {
    'tesla': PROMPTS.TESLA,
    'mozart': PROMPTS.MOZART,
    'holmes': PROMPTS.HOLMES
};

app.post('/api/chat', async (req, res) => {
    try {
        const { characterId, userMessage, history } = req.body;

        if (!characterId || !userMessage) {
            res.status(400).json({ error: 'Missing characterId or userMessage' });
            return;
        }

        const systemPrompt = CHAR_PROMPT_MAP[characterId];
        if (!systemPrompt) {
            res.status(400).json({ error: 'Invalid characterId' });
            return;
        }

        // Construct messages for OpenAI
        const messages = [
            { role: 'system', content: systemPrompt },
            ...history,
            { role: 'user', content: userMessage }
        ];

        const completion = await openai.chat.completions.create({
            messages: messages as any,
            model: 'gpt-4o',
        });

        const reply = completion.choices[0].message.content;
        res.json({ reply });

    } catch (error) {
        console.error('Error generating AI response:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
