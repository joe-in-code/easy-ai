---
description: Critical project context and hand-off state for Easy AI
alwaysApply: true
---

# Easy AI - Project Context & Hand-off

## Core Objective
A Generative UI platform called "Easy AI" where users describe ideas and the system generates interactive web experiences (tables, charts, tabs) as aids to the conversation.

## Tech Stack
- Frontend: React (Vite, TS, Tailwind CSS v4, Framer Motion, Lucide React, Recharts)
- Backend: Node.js (tsx, Express, OpenAI client library)
- LLM Provider: OpenRouter (Default: google/gemini-3-flash-preview)

## Key Implementation Decisions
1. **Neutral Branding**: Assistant is a neutral persona.
2. **Conversational Directness**: LLM output matches raw intent; UI aids (blocks) are secondary.
3. **Structured Communication**: Backend enforces a JSON schema via system prompt and `response_format: "json_object"`.
4. **Decoupled Engine**: Uses OpenRouter directly, not Codex/Cursor SDK.

## Current State (Session Hand-off - Dec 23, 2026)
- Backend is running on port 3001 using `tsx server/index.ts`.
- Frontend is configured to talk to `http://localhost:3001/chat`.
- Mock logic has been replaced with live OpenRouter inference.
- Environment variables (`OPENROUTER_API_KEY`) are stored in `server/.env` (GIT IGNORED).

## How to Iterate
1. Check `server/.env` exists and has a valid key.
2. Start backend: `cd server && npm run dev`.
3. Start frontend: `npm run dev`.
4. To modify the LLM behavior, edit the `systemPrompt` in `server/index.ts`.
5. To add visual aids, add new block types to the schema in `App.tsx` and `server/index.ts`.
