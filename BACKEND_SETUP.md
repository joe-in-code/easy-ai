# Backend Integration (OpenRouter)

The backend is configured to call LLMs directly via the OpenRouter API using the `openai` client.

## Setup
1. Open the `server` directory: `cd server`
2. Create a `.env` file based on `.env.example`.
3. Add your `OPENROUTER_API_KEY` to the `.env` file.
   - You can obtain a key at [openrouter.ai](https://openrouter.ai/keys).
4. (Optional) Change the `MODEL_ID` in `.env`.
   - Default is `google/gemini-2.0-flash-001`.
   - Other examples: `anthropic/claude-3-opus`, `openai/gpt-4-turbo`.

## Running the Server
In a separate terminal:
```bash
cd server
npm run dev
```

The server will run on `http://localhost:3001`.

## Decoupled Architecture
This project is decoupled from specific IDE SDKs. It uses the `openai` client library to interact with OpenRouter directly.

## Session Hand-off
To allow a new LLM session to pick up exactly where this one left off, refer to:
- `.cursor/rules/project-handover.mdc`: Contains the core logic, tech stack, and current state.
- `HISTORY.md`: Tracks the evolution of versions and features.

