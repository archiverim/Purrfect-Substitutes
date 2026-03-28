# Purrfect Substitutes

A Node.js + Express backend for a simple ingredient substitute AI app.

## What was added

- Express backend with `/ask`, `/history`, and `/history/clear`
- SQLite database persistence for saved history
- Frontend history panel and client-side fetch logic
- Node test coverage via built-in `node --test`
- GitHub Actions CI workflow

## Local setup

1. Install dependencies:
```bash
npm install
```
2. Add a `.env` file with your OpenAI API key:
```env
OPENAI_API_KEY=your_api_key_here
```
3. Start the app:
```bash
npm start
```
4. Run tests:
```bash
npm test
```

## Deploy options

- Use a Node.js friendly host like Render, Railway, or Vercel (with a custom server build).
- For a quick deploy, link this repo to GitHub and let the workflow run on every push.
