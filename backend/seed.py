import uuid
import random
from datetime import datetime, timedelta
from sqlmodel import Session, select
from faker import Faker
from app.database import engine
from app.models import User, Client, Campaign, Lead, Customer, Order, Task

fake = Faker()

def seed_data():
    with Session(engine) as session:
        print("Cleaning old data...")
        session.query(Order).delete()
        session.query(Customer).delete()
        session.query(Lead).delete()
        session.query(Campaign).delete()
        session.query(Client).delete()
        session.query(User).delete()
        session.query(Task).delete()
        session.commit()

        print("1. Seeding Agency Staff...")
        admin = User(full_name="Admin User", email="admin@agency.com", role="Admin")
        session.add(admin)
        session.commit()
        session.refresh(admin)

        print("2. Seeding Clients...")
        clients = []
        for _ in range(3): # Creating 3 different clients
            client = Client(
                company_name=fake.company(),
                industry=random.choice(["E-commerce", "Fashion", "Tech"]),
                contact_email=fake.company_email(),
                website=fake.url()
            )
            session.add(client)
            clients.append(client)
        session.commit()
        for c in clients: session.refresh(c)

        print("3. Seeding Campaigns & Leads...")
        for client in clients:
            # Each client gets 2 campaigns
            for _ in range(2):
                camp = Campaign(
                    name=f"{fake.word().capitalize()} Campaign",
                    platform=random.choice(["Facebook", "Google", "TikTok"]),
                    budget=random.uniform(1000, 5000),
                    start_date=datetime.now(),
                    client_id=client.id
                )
                session.add(camp)
                session.commit()
                session.refresh(camp)

                # Each campaign generates 5 leads
                for _ in range(5):
                    lead = Lead(
                        first_name=fake.first_name(),
                        last_name=fake.last_name(),
                        email=fake.email(),
                        status=random.choice(["New", "Contacted", "Qualified"]),
                        campaign_id=camp.id
                    )
                    session.add(lead)
            session.commit()

        print("4. Seeding Shopify-style Customers & Orders...")
        for client in clients:
            for _ in range(10): # Each client has 10 real customers
                cust = Customer(
                    name=fake.name(),
                    email=fake.email(),
                    total_spent=0.0,
                    client_id=client.id
                )
                session.add(cust)
                session.commit()
                session.refresh(cust)

                # Each customer has 1-3 orders
                for _ in range(random.randint(1, 3)):
                    amt = round(random.uniform(50, 300), 2)
                    order = Order(
                        customer_id=cust.id,
                        amount=amt,
                        status=random.choice(["Paid", "Paid", "Pending"]),
                        created_at=fake.date_time_between(start_date="-60d", end_date="now")
                    )
                    session.add(order)
                    cust.total_spent += amt
                    cust.order_count += 1
                
                session.commit()

        print("5. Seeding Tasks...")
        for _ in range(10):
            task = Task(
                title=fake.sentence(),
                description=fake.text(),
                is_completed=random.choice([True, False]),
                user_id=admin.id,
                client_id=random.choice(clients).id
            )
            session.add(task)
        
        session.commit()
        print("✅ SUCCESS: Everything is linked and seeded!")

if __name__ == "__main__":
    seed_data()