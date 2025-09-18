# IntelliReach

Frontend: React + Vite + Tailwind + Framer Motion + Recharts

Backend: Express (TypeScript), in-memory data, zod validation

Run frontend:

1. npm install
2. npm run dev

Run backend (in another terminal):

1. cd server
2. npm install
3. npm run dev

## Backend (Express CommonJS)

- cd server
- npm install
- npm run dev

Available endpoints:
- GET /health
- GET /campaigns
- POST /campaigns
- PUT /campaigns/:id
- DELETE /campaigns/:id
- POST /campaigns/:id/schedule
- GET /templates
- POST /templates
- PUT /templates/:id
- DELETE /templates/:id
- GET /analytics

API endpoints:

- GET /health
- GET /campaigns
- GET /campaigns/:id
- POST /campaigns { name, status?, scheduledAt? }
- PUT /campaigns/:id { name?, status?, scheduledAt? }
- DELETE /campaigns/:id
- POST /campaigns/:id/schedule { mode: 'now'|'later', datetime?, timezone? }
- GET /templates
- POST /templates { name, subject, body }
- PUT /templates/:id { name?, subject?, body? }
- DELETE /templates/:id
- GET /analytics

Note: Frontend currently uses mock data; switch to these endpoints when wiring up real API calls.



