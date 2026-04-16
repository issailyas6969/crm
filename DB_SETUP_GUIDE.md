# CRM — Database Setup & Seeding Guide

## Project structure (final)

```
your-project/
├── docker-compose.yml
├── seed.py                  ← drop this at project root
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py
│       ├── models.py
│       └── database.py
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    └── src/
        └── App.jsx
```

---

## Step 1 — requirements.txt

Make sure your `backend/requirements.txt` includes:

```
fastapi
uvicorn[standard]
sqlmodel
psycopg2-binary
python-dotenv
```

---

## Step 2 — docker-compose.yml (verify env vars match)

The three key things that must match across services:

```yaml
# In the postgres service:
POSTGRES_USER: user
POSTGRES_PASSWORD: password
POSTGRES_DB: crm_db

# In the backend service:
DATABASE_URL: postgresql://user:password@postgres:5432/crm_db
#                           ^^^^   ^^^^^^^^  ^^^^^^^^
#                          must match POSTGRES_USER/PASSWORD/DB above
```

The hostname is `postgres` (the service name), NOT `localhost`.
`localhost` would look for Postgres inside the backend container — it won't find it.

---

## Step 3 — Start the stack

```bash
# From your project root:
docker compose up --build
```

Wait for this line before running the seed:
```
postgres  | database system is ready to accept connections
```

You should also see FastAPI start:
```
backend   | INFO:     Application startup complete.
```

---

## Step 4 — Run the seed

### Option A — from outside Docker (easiest)
```bash
# Set DATABASE_URL to use localhost (outside Docker, Postgres is on port 5432)
export DATABASE_URL="postgresql://user:password@localhost:5432/crm_db"
python seed.py
```

### Option B — inside the backend container (recommended)
```bash
docker compose exec backend python seed.py
```

Expected output:
```
🌱 Seeding database...
✅ Seeding complete!
   Users:     3
   Clients:   4
   Campaigns: 4
   Leads:     10
   Customers: 5
   Orders:    12
   Tasks:     7
```

Running it a second time is safe — it checks for existing data and skips:
```
✅ Database already seeded. Skipping.
```

---

## Step 5 — Verify in Postgres directly

```bash
# Open a psql shell inside the Postgres container
docker compose exec postgres psql -U user -d crm_db

# Then run:
\dt                         -- list all tables
SELECT count(*) FROM lead;  -- should return 10
SELECT count(*) FROM client; -- should return 4
\q                          -- quit
```

---

## Step 6 — Test the API

```bash
# All leads
curl http://localhost:8000/leads/

# All clients
curl http://localhost:8000/clients/

# Create a new lead (example)
curl -X POST http://localhost:8000/leads/ \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Test",
    "last_name": "User",
    "email": "test@example.com",
    "status": "New",
    "campaign_id": "<paste a campaign UUID from GET /campaigns/>"
  }'
```

FastAPI auto-docs (Swagger UI): http://localhost:8000/docs
Frontend: http://localhost:3000

---

## Troubleshooting

### "Connection refused" when running seed.py locally
The DATABASE_URL must use `localhost` (not `postgres`) when running outside Docker:
```bash
export DATABASE_URL="postgresql://user:password@localhost:5432/crm_db"
```

### "could not connect to server" inside Docker
The backend starts before Postgres is fully ready. The docker-compose.yml has a
`depends_on` + `healthcheck` — but if it still fails, add a retry loop to database.py:

```python
import time
from sqlalchemy.exc import OperationalError

def init_db():
    for i in range(10):
        try:
            SQLModel.metadata.create_all(engine)
            return
        except OperationalError:
            print(f"DB not ready, retrying ({i+1}/10)...")
            time.sleep(2)
    raise RuntimeError("Could not connect to database after 10 retries")
```

### Tables don't exist / "relation does not exist"
The models must be imported before `SQLModel.metadata.create_all(engine)`.
In seed.py this is handled — but in main.py make sure you import models before calling init_db().

### Frontend shows "Error: Failed to fetch"
CORS is not configured. Add this to main.py:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Reset everything and start fresh
```bash
docker compose down -v   # -v removes the postgres volume (all data deleted)
docker compose up --build
docker compose exec backend python seed.py
```
