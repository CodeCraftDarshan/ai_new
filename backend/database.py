import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_DATABASE_URL")
if SUPABASE_URL:
    engine = create_engine(SUPABASE_URL)
else:
    print("WARNING: SUPABASE_DATABASE_URL not found in .env. Falling back to local SQLite.")
    engine = create_engine("sqlite:///./auraqc.db", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Complaint(Base):
    __tablename__ = "complaints"
    complaint_id = Column(String, primary_key=True, index=True)
    text = Column(String)
    defect_type = Column(String)
    sku = Column(String)
    region = Column(String)
    date = Column(String)
    severity = Column(String)

class ComplaintCluster(Base):
    __tablename__ = "complaint_clusters"
    cluster_id = Column(String, primary_key=True, index=True)
    title = Column(String)
    sku = Column(String)
    defect_family = Column(String)
    count = Column(Integer)
    first_seen = Column(String)
    last_seen = Column(String)
    confidence = Column(Float)
    severity = Column(String)
    ai_summary = Column(String)

class InvestigationTicket(Base):
    __tablename__ = "investigation_tickets"
    ticket_id = Column(String, primary_key=True, index=True)
    cluster_id = Column(String, index=True)
    timestamp = Column(String)
    content = Column(String)
    severity = Column(String)
    associated_sku = Column(String)

class ResolutionAction(Base):
    __tablename__ = "resolution_actions"
    action_id = Column(String, primary_key=True, index=True)
    cluster_id = Column(String, index=True)
    batch_id = Column(String)
    title = Column(String)
    completed = Column(Integer) # 0 or 1 for boolean

class SupplierNotice(Base):
    __tablename__ = "supplier_notices"
    notice_id = Column(String, primary_key=True, index=True)
    cluster_id = Column(String, index=True)
    content = Column(String)
    status = Column(String) # "draft", "sent"

class ExecutionLog(Base):
    __tablename__ = "execution_logs"
    log_id = Column(String, primary_key=True, index=True)
    cluster_id = Column(String, index=True)
    message = Column(String)
    timestamp = Column(String)
    status = Column(String) # "completed", "pending"

class TraceNode(Base):
    __tablename__ = "trace_nodes"
    node_id = Column(String, primary_key=True, index=True)
    batch_id = Column(String, index=True) # The root batch this trace belongs to
    name = Column(String)
    type = Column(String) # e.g., "supplier", "processing", "assembly"
    lot = Column(String)
    status = Column(String) # "NORMAL", "SUSPECT", "IMPLICATED", "SOURCE"
    parent_ids = Column(String) # comma-separated list of parent node_ids
    details = Column(String) # JSON string or specific text like "Passed Inspection"

def init_db():
    Base.metadata.create_all(bind=engine)
