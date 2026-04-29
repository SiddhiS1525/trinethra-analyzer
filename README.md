# Supervisor Feedback Analyzer

## Setup
1. Install Node.js
2. Install Ollama
3. Run: ollama pull llama3.2
4. Start backend: node server.js
5. Open frontend/index.html

## Architecture
Frontend → Backend → Ollama

## Features
- Evidence extraction
- Score with reason
- KPI mapping
- Gap analysis
- Follow-up questions

## Challenges
- Handling JSON output from LLM
- Avoiding hallucination

## Improvements
- Better UI
- Editable output
