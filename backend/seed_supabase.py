import os
from database import Base, engine, SessionLocal, ComplaintCluster, InvestigationTicket
from main import on_startup

def seed_supabase():
    print("Initializing Supabase Schema...")
    Base.metadata.create_all(bind=engine)
    print("Schema created.")
    
    db = SessionLocal()
    # Check if data exists
    if db.query(ComplaintCluster).count() == 0:
        print("Injecting sample data...")
        on_startup()
        print("Sample data inserted successfully!")
    else:
        print("Database already contains records. Skipping injection.")
        
    db.close()

if __name__ == "__main__":
    seed_supabase()
