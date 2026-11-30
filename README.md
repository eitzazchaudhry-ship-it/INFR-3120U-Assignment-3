# DueDate

Assignment tracker web app for students

## Links

- Live Site: https://infr-3120u-assignment-3-bo2m.onrender.com/
- GitHub Repository: `https://github.com/eitzazchaudhry-ship-it/INFR-3120U-Assignment-3`

## What It Does

- Home page (`/`) with summary counts (total tracked, completed, high priority left), upcoming deadlines, and how it works
- Shared header and footer EJS partials across pages
- Assignments page (`/assignments`) sorted by soonest due date with search by title or course and status filters (`All`, `Not Started`, `In Progress`, `Done`)
- Add, view, edit, and delete assignments backed by MongoDB Atlas, with a confirmation prompt before deleting

## Tech Stack

- Node.js, Express (`npm run start` / `./bin/www` and `app.js`)
- MongoDB Atlas (`AssignmentTracker` database, `assignments` collection) and Mongoose
- EJS views and partials, routes, and controllers
- Bootstrap 5.3.3 and `public/stylesheets/style.css`
- `dotenv` (`.env`), `.env.example`, and `.gitignore`
- Render

## Data Model (`assignments`)

- `title`: String
- `course`: String
- `dueDate`: Date
- `priority`: String (`Low`, `Medium`, `High` — default `Medium`)
- `status`: String (`Not Started`, `In Progress`, `Done` — default `Not Started`)
- `notes`: String

## Routes

- `GET /` — Home page
- `GET /assignments` — Assignments list page and add form
- `POST /assignments` — Create assignment
- `POST /assignments/:id/edit` — Update assignment
- `POST /assignments/:id/delete` — Delete assignment after confirmation
