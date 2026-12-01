# Ibnu Qayyim Portfolio

Personal portfolio with a hero page, a project list and a page per project with a screenshot gallery.
The site only reads the database. Projects live as folders in `content/projects` and are written to the database with `npm run import`.
Stack: Next.js 15, PostgreSQL, Drizzle ORM, TypeScript.

## Requirements

- Node.js 24+
- A running PostgreSQL server (the pgAdmin bundle includes one)

## One-time setup

1. Edit `.env.local`, then copy it to `.env` because drizzle-kit and the import script read `.env`:

```
DATABASE_URL=postgres://postgres:PASSWORD@localhost:5432/ibnuk
```

2. Install dependencies, create the tables and load the projects:

```bash
npm install
npm run migrate
npm run import -- --apply
```

## Adding or changing projects

Each project is one folder, `content/projects/<slug>/`, where the slug is lowercase letters, digits and dashes:

```
content/projects/my-project/
  project.json      title and category are required
  description.md    optional; paragraphs separated by a blank line
  cover.png         any images or video named in project.json
```

```json
{
  "title": "My Project",
  "technologies": "Python, PyTorch",
  "link": "https://github.com/BuburEncer/my-project",
  "link2": "https://www.kaggle.com/code/ibnuqayyim/my-project",
  "category": "ai",
  "createdAt": "2026-10-27T13:54:03Z",
  "image": "cover.png",
  "video": "demo.mp4",
  "gallery": [{ "file": "gallery-01.png", "caption": "What this screenshot shows" }]
}
```

- `category` is `ai` or `software`. Links must be http(s) GitHub or Kaggle URLs.
- Images are PNG, JPEG, WebP or GIF up to 2 MB. Videos are MP4 or WebM up to 20 MB. Gallery captions are required, up to 500 characters.
- `createdAt` sets the order on `/projects`. Write it with a time zone, for example `Z`.

Then run:

```bash
npm run import            # show what would be added, updated or removed
npm run import -- --apply # write it, in one transaction
```

The import makes the database match the folders: deleting a folder removes that project and its gallery. Invalid content stops the import before anything is written.

## Running (dev)

```bash
npm run dev
```

Open:

- http://localhost:3000 for the home page (hero)
- http://localhost:3000/projects for the project list

## Other commands

```bash
npm run test       # unit tests (Vitest)
npm run build      # production build
npm run generate   # generate a new migration after a schema change
npm run migrate    # apply migrations
```

## Deploy to Vercel

1. Import the repository in Vercel and add a Postgres database (Neon). Set `DATABASE_URL` for Production.
2. Deploy. `vercel.json` runs `drizzle-kit migrate && next build`, which creates the tables in the production database.
3. Load the projects from your machine with the production connection string:

```bash
# bash
DATABASE_URL="<production connection string>" npm run import -- --apply
```

```powershell
# PowerShell
$env:DATABASE_URL="<production connection string>"; npm run import -- --apply; Remove-Item Env:DATABASE_URL
```

Run the same command again whenever `content/projects` changes. No redeploy is needed.
