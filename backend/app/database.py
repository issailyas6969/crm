import os
import time
from sqlmodel import create_engine, Session, SQLModel

# Always use Docker DB (no localhost fallback)
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://user:issa@db:5432/crm_db"
)

# Retry logic for DB startup
engine = None
for i in range(10):
    try:
        engine = create_engine(DATABASE_URL, echo=True)
        with engine.connect() as conn:
            print("✅ Connected to DB")
        break
    except Exception as e:
        print(f"⏳ DB not ready... retry {i+1}/10")
        time.sleep(3)

if engine is None:
    raise Exception("❌ Could not connect to database")

# Initialize tables
def init_db():
    SQLModel.metadata.create_all(engine)

# Dependency
def get_session():
    with Session(engine) as session:
        yield session