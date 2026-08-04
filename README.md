# Rockwell One

A mobile-first personal operations app for properties, jobs, finances, and tasks.

## Run it

Option 1: Upload this folder to GitHub Pages, Netlify, Cloudflare Pages, or another static host.

Option 2: On a computer, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Current features

- Dashboard with alerts and metrics
- Property records and property detail view
- Jobs
- Income and expense tracking
- Tasks with completion toggles
- Local browser storage
- JSON backup export
- Mobile-first dark interface

## Important

Data is currently stored only in the browser using localStorage. Export a backup regularly. A later version should use Supabase for login, cloud sync, database storage, and sensor integrations.
