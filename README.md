# KogaChat

Run npm ci and npm run dev for local scripted chat. Vercel builds the Next.js export into out and hosts api/chat.mjs separately. Use vercel dev for the function locally.

## Optional GPT-6 Luna replies

In Vercel project settings, scope OPENAI_API_KEY (sensitive) and KOGACHAT_AI=1 to Preview and the kogachat branch. Redeploy. Never use a NEXT_PUBLIC_ key. Visitors choose Try Luna to start an AI session. Only the last nine text turns go to OpenAI. Drawings stay local. Requests use store=false. Disable by removing KOGACHAT_AI and redeploying.

AI calls are billable. The function throttles per instance and caps input and output sizes. Before broad public sharing, set up Vercel Firewall rate limiting and monitor OpenAI project usage. In-memory limits reset on cold starts and do not provide a hard spending cap.
