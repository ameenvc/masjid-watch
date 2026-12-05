# Masjid Watch

A Next.js civic archive for masjids in India, backed by a Node.js API and PostgreSQL.

## Run

Needs Docker (for Postgres).

```bash
cd masjid-india
npm install
npm --prefix server install
npm run db:up
npm run db:reset
```

Then in two terminals:

```bash
npm run dev:api    # API on http://localhost:4000
npm run dev        # site on http://localhost:3000
```

## Data

- 91 researched historic mosques (history, legal/current note, photo)
- 9 marked dummy neighbourhood files from the first edition
- Community submissions go into Postgres via `POST /api/masjids`

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- `react-icons` for all interface icons
- English / Hindi toggle (stored in the browser)

## Notes

- Dummy registry rows are marked. Historical entries say so in the source note.
- The submit form stores files in `localStorage` and lists them in the registry.
- Editorial design is intentionally close to a cream-and-ink newspaper desk.
