# GrowthPilot frontend

Next.js and TypeScript marketing site and workspace UI. This is an early prototype. Campaign plans and motion previews use sample data.

## Local setup
Use Node 24 and npm. Run `npm ci` then `npm run dev`. Open http://127.0.0.1:3220. The home page, /ai-team and /prompt-studio work without credentials.

Run [growthpilot-backend](https://github.com/Tharaka-Maheshwara/growthpilot-backend) separately for authentication and drafts. Next.js forwards /api requests to http://127.0.0.1:3221 by default. For another API host, copy .env.example to .env.local, set API_BASE_URL without a trailing slash and rebuild. Keep all service credentials in the backend.

## Verification
Run `npm run build` and `npm test`. For a local production preview use `npm start` after building. With both services running without Supabase configuration run `node scripts/smoke.mjs`.

Branch from develop, open a pull request into develop and promote tested releases through staging to main. Coordinate API changes with the backend.

Sample photography from Unsplash. Font licenses are in public/OFL.txt and public/studio/Inter-License.txt.
