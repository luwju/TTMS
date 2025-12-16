## AARTEMS Monorepo

This repository contains the core services for **Addis Ababa Real-Time Traffic Management System (AARTEMS)**.

### Structure

- `nextjs-backend`: Next.js 14 (App Router, TypeScript) backend and admin UI.
- `flutter-mobile`: Flutter apps for drivers and traffic officers (to be added).
- `python-ml-service`: Python FastAPI microservice for congestion prediction (to be added).

### Backend (Next.js) – Getting Started

1. `cd nextjs-backend`
2. `npm install`
3. Create a `.env.local` file with:

   ```bash
   MONGODB_URI="your-mongodb-atlas-connection-string"
   MONGODB_DB="aartems"
   ```

4. Run the dev server:

   ```bash
   npm run dev
   ```

The API endpoint `POST /api/incidents/report` accepts JSON with:

```json
{
  "reporterId": "<user ObjectId string>",
  "type": "accident",
  "description": "Rear-end collision near Bole",
  "location": { "lat": 8.9806, "lng": 38.7578 },
  "severity": "medium",
  "mediaUrls": ["https://example.com/image.jpg"]
}
```

It stores a GeoJSON `Point` in the `incidents` collection, initializes status as `reported`, and returns the generated `reportId`.


