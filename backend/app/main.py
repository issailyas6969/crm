from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import List
import uuid

from .database import init_db, get_session
from .models import Lead, Client, Campaign, Customer, Order, Task, User

app = FastAPI(
    title="Marketing Agency CRM API",
    root_path="/api"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

@app.get("/")
def read_root():
    return {"message": "CRM API is running"}

# ─── LEADS ───────────────────────────────────────────────────────────────────

@app.post("/leads/", response_model=Lead)
def create_lead(lead: Lead, session: Session = Depends(get_session)):
    session.add(lead)
    session.commit()
    session.refresh(lead)
    return lead

@app.get("/leads/", response_model=List[Lead])
def read_leads(session: Session = Depends(get_session)):
    return session.exec(select(Lead).where(Lead.is_deleted == False)).all()

@app.get("/leads/{lead_id}", response_model=Lead)
def read_lead(lead_id: uuid.UUID, session: Session = Depends(get_session)):
    lead = session.get(Lead, lead_id)
    if not lead or lead.is_deleted:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@app.put("/leads/{lead_id}", response_model=Lead)
def update_lead(lead_id: uuid.UUID, data: Lead, session: Session = Depends(get_session)):
    lead = session.get(Lead, lead_id)
    if not lead or lead.is_deleted:
        raise HTTPException(status_code=404, detail="Lead not found")
    for k, v in data.dict(exclude_unset=True, exclude={"id"}).items():
        if v is not None:
            setattr(lead, k, v)
    session.add(lead)
    session.commit()
    session.refresh(lead)
    return lead

@app.delete("/leads/{lead_id}")
def delete_lead(lead_id: uuid.UUID, session: Session = Depends(get_session)):
    lead = session.get(Lead, lead_id)
    if not lead or lead.is_deleted:
        raise HTTPException(status_code=404, detail="Lead not found")
    lead.is_deleted = True
    session.add(lead)
    session.commit()
    return {"ok": True}

# ─── CLIENTS ─────────────────────────────────────────────────────────────────

@app.post("/clients/", response_model=Client)
def create_client(client: Client, session: Session = Depends(get_session)):
    session.add(client)
    session.commit()
    session.refresh(client)
    return client

@app.get("/clients/", response_model=List[Client])
def read_clients(session: Session = Depends(get_session)):
    return session.exec(select(Client).where(Client.is_deleted == False)).all()

@app.get("/clients/{client_id}", response_model=Client)
def read_client(client_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Client, client_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Client not found")
    return c

@app.delete("/clients/{client_id}")
def delete_client(client_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Client, client_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Client not found")
    c.is_deleted = True
    session.add(c)
    session.commit()
    return {"ok": True}

# ─── CAMPAIGNS ───────────────────────────────────────────────────────────────

@app.post("/campaigns/", response_model=Campaign)
def create_campaign(campaign: Campaign, session: Session = Depends(get_session)):
    session.add(campaign)
    session.commit()
    session.refresh(campaign)
    return campaign

@app.get("/campaigns/", response_model=List[Campaign])
def read_campaigns(session: Session = Depends(get_session)):
    return session.exec(select(Campaign).where(Campaign.is_deleted == False)).all()

@app.get("/campaigns/{campaign_id}", response_model=Campaign)
def read_campaign(campaign_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Campaign, campaign_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return c

@app.delete("/campaigns/{campaign_id}")
def delete_campaign(campaign_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Campaign, campaign_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Campaign not found")
    c.is_deleted = True
    session.add(c)
    session.commit()
    return {"ok": True}

# ─── CUSTOMERS ───────────────────────────────────────────────────────────────

@app.post("/customers/", response_model=Customer)
def create_customer(customer: Customer, session: Session = Depends(get_session)):
    session.add(customer)
    session.commit()
    session.refresh(customer)
    return customer

@app.get("/customers/", response_model=List[Customer])
def read_customers(session: Session = Depends(get_session)):
    return session.exec(select(Customer).where(Customer.is_deleted == False)).all()

@app.get("/customers/{customer_id}", response_model=Customer)
def read_customer(customer_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Customer, customer_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Customer not found")
    return c

@app.delete("/customers/{customer_id}")
def delete_customer(customer_id: uuid.UUID, session: Session = Depends(get_session)):
    c = session.get(Customer, customer_id)
    if not c or c.is_deleted:
        raise HTTPException(status_code=404, detail="Customer not found")
    c.is_deleted = True
    session.add(c)
    session.commit()
    return {"ok": True}

# ─── ORDERS ──────────────────────────────────────────────────────────────────

@app.post("/orders/", response_model=Order)
def create_order(order: Order, session: Session = Depends(get_session)):
    session.add(order)
    session.commit()
    session.refresh(order)
    return order

@app.get("/orders/", response_model=List[Order])
def read_orders(session: Session = Depends(get_session)):
    return session.exec(select(Order).where(Order.is_deleted == False)).all()

# ─── TASKS ───────────────────────────────────────────────────────────────────

@app.post("/tasks/", response_model=Task)
def create_task(task: Task, session: Session = Depends(get_session)):
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.get("/tasks/", response_model=List[Task])
def read_tasks(session: Session = Depends(get_session)):
    return session.exec(select(Task).where(Task.is_deleted == False)).all()

@app.put("/tasks/{task_id}", response_model=Task)
def update_task(task_id: uuid.UUID, data: Task, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task or task.is_deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    for k, v in data.dict(exclude_unset=True, exclude={"id"}).items():
        if v is not None:
            setattr(task, k, v)
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.delete("/tasks/{task_id}")
def delete_task(task_id: uuid.UUID, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task or task.is_deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    task.is_deleted = True
    session.add(task)
    session.commit()
    return {"ok": True}

# ─── USERS ───────────────────────────────────────────────────────────────────

@app.post("/users/", response_model=User)
def create_user(user: User, session: Session = Depends(get_session)):
    session.add(user)
    session.commit()
    session.refresh(user)
    return user

@app.get("/users/", response_model=List[User])
def read_users(session: Session = Depends(get_session)):
    return session.exec(select(User).where(User.is_deleted == False)).all()

