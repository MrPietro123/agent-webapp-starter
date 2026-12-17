# Agent Webapp Starter

Small practice project: a web app with a tool-using "agent", tests, and a GitHub Actions CI/CD pipeline that deploys to GitHub Pages.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run lint
npm run build
```

## Publish to GitHub
1. Create an empty repo on GitHub (e.g. `agent-webapp-starter`).
2. In this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<you>/agent-webapp-starter.git
   git push -u origin main
   ```
3. In the repo: **Settings > Pages > Source: GitHub Actions**.
4. Open the **Actions** tab. `Deploy to GitHub Pages` runs on push to `main`; your URL appears in the run summary.

## Practice the real workflow
```bash
git switch -c feature/new-tool
# edit src/agent.js, add a test in tests/
git push -u origin feature/new-tool
```
Open a pull request: `CI` runs lint, tests and build. Break a test on purpose to see a failed check, fix it, then merge. Merging to `main` triggers the deploy.

Then try: branch protection (Settings > Branches: require the CI check), Dependabot, and secrets (Settings > Secrets) for an API key.

## Making the agent real
`decide()` in `src/agent.js` is rule-based. In production an LLM picks the tool. Never put API keys in browser code: call a small backend (Cloudflare Worker, Vercel/Netlify function, or your own API) that holds the key, and have `decide()` call that.
