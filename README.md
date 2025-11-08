Task Manager – Django REST Framework + React (Vite)

Project structure

- backend: Django + DRF API (SQLite)
- frontend: React + Vite UI (Axios)

Requirements

- Python 3.10+
- Node.js 18+ and npm

1) Backend setup (Windows PowerShell)

1. Open PowerShell in the repository root:

   cd "D:\Application\operational test"

2. Create and activate a virtualenv, then install dependencies:

   python -m venv backend\venv
   backend\venv\Scripts\Activate.ps1
   pip install -r backend\requirements.txt

3. Apply migrations and run the server (SQLite DB auto-creates):

   cd backend
   python manage.py makemigrations tasks
   python manage.py migrate
   python manage.py runserver

The API will be available at http://127.0.0.1:8000/api/.

2) Frontend setup

Open a new PowerShell window (keep backend running) and run:

   cd "D:\Application\operational test\frontend"
   npm install
   npm run dev

The app will be available at http://127.0.0.1:5173.

API endpoints (DRF ViewSet)

- GET /api/tasks/ – List all tasks
- POST /api/tasks/ – Create a new task
- GET /api/tasks/{id}/ – Retrieve task by ID
- PUT /api/tasks/{id}/ – Update title and description (completed ignored)
- PATCH /api/tasks/{id}/ – Toggle completed only (expects { \"completed\": boolean })
- DELETE /api/tasks/{id}/ – Delete a task

Quick API smoke test (optional)

With backend running, in PowerShell:

- Create:

   curl -Method POST -Uri http://127.0.0.1:8000/api/tasks/ -ContentType "application/json" -Body '{\"title\":\"Test\",\"description\":\"Try DRF\"}'

- List:

   curl http://127.0.0.1:8000/api/tasks/

- Update (PUT):

   curl -Method PUT -Uri http://127.0.0.1:8000/api/tasks/1/ -ContentType "application/json" -Body '{\"title\":\"Updated\",\"description\":\"New desc\"}'

- Toggle completed (PATCH):

   curl -Method PATCH -Uri http://127.0.0.1:8000/api/tasks/1/ -ContentType "application/json" -Body '{\"completed\":true}'

- Delete:

   curl -Method DELETE -Uri http://127.0.0.1:8000/api/tasks/1/

Notes

- CORS is enabled for http://127.0.0.1:5173 and http://localhost:5173.
- SQLite database is stored as backend/db.sqlite3.
- If port 8000 or 5173 is taken, change them (Django: runserver 0.0.0.0:8001, Vite: update vite.config.js).


