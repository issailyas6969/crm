import uuid
from datetime import datetime
from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship


# --- 1. AGENCY STAFF ---
class User(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    full_name: str
    email: str = Field(unique=True)
    role: str = "Account Manager"
    is_deleted: bool = Field(default=False)
    tasks: List["Task"] = Relationship(back_populates="assignee")


# --- 2. CLIENTS ---
class Client(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    name: str
    industry: str
    website: Optional[str] = None
    email: str
    is_deleted: bool = Field(default=False)
    campaigns: List["Campaign"] = Relationship(back_populates="client")
    customers: List["Customer"] = Relationship(back_populates="client")
    tasks: List["Task"] = Relationship(back_populates="client")


# --- 3. CAMPAIGNS ---
class Campaign(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    name: str
    platform: str
    budget: float = 0.0
    start_date: Optional[datetime] = Field(default_factory=datetime.utcnow)
    end_date: Optional[datetime] = None
    leads_count: int = 0
    status: str = "Planned"
    is_deleted: bool = Field(default=False)
    client_id: Optional[uuid.UUID] = Field(default=None, foreign_key="client.id")
    client: Optional[Client] = Relationship(back_populates="campaigns")
    leads: List["Lead"] = Relationship(
        back_populates="campaign",
        sa_relationship_kwargs={"cascade": "all, delete-orphan", "passive_deletes": True}
    )


# --- 4. LEADS ---
class Lead(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    first_name: str
    last_name: str
    email: str
    phone: Optional[str] = None
    status: str = "New"
    is_deleted: bool = Field(default=False)
    campaign_id: Optional[uuid.UUID] = Field(default=None, foreign_key="campaign.id")
    campaign: Optional[Campaign] = Relationship(back_populates="leads")


# --- 5. CUSTOMERS ---
class Customer(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    name: str
    email: str
    total_spent: float = 0.0
    order_count: int = 0
    is_deleted: bool = Field(default=False)
    client_id: Optional[uuid.UUID] = Field(default=None, foreign_key="client.id")
    client: Optional[Client] = Relationship(back_populates="customers")
    orders: List["Order"] = Relationship(
        back_populates="customer",
        sa_relationship_kwargs={"cascade": "all, delete-orphan", "passive_deletes": True}
    )


# --- 6. ORDERS ---
class Order(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    amount: float
    status: str = "Pending"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_deleted: bool = Field(default=False)
    customer_id: uuid.UUID = Field(foreign_key="customer.id")
    customer: Customer = Relationship(back_populates="orders")


# --- 7. TASKS ---
class Task(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    title: str
    description: str
    is_completed: bool = False
    due_date: Optional[datetime] = None
    is_deleted: bool = Field(default=False)
    user_id: Optional[uuid.UUID] = Field(default=None, foreign_key="user.id")
    assignee: Optional[User] = Relationship(back_populates="tasks")
    client_id: Optional[uuid.UUID] = Field(default=None, foreign_key="client.id")
    client: Optional[Client] = Relationship(back_populates="tasks")