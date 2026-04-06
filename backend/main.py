from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import SessionLocal, init_db, ComplaintCluster, InvestigationTicket, ResolutionAction, SupplierNotice, ExecutionLog, TraceNode
from agent import run_agentic_rca, AgentRequest
from pydantic import BaseModel

app = FastAPI(title="AuraQC Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.on_event("startup")
def on_startup():
    init_db()
    db = SessionLocal()
    
    # Mock data injection
    if db.query(ComplaintCluster).count() == 0:
        clusters = [
            ComplaintCluster(cluster_id="CL-992", title="Foreign Object - Canned Beans", count=142, first_seen="Oct 24, 2023", last_seen="2h ago", confidence=0.92, severity="Critical", sku="CB-15-ORG", defect_family="Foreign Object", ai_summary="High confidence anomaly localized to Batch 402."),
            ComplaintCluster(cluster_id="CL-984", title="Sour Taste - 1% Milk", count=84, first_seen="Oct 25, 2023", last_seen="5h ago", confidence=0.89, severity="Medium", sku="Dairy", defect_family="Taste", ai_summary="90% localized to Northeast distribution."),
            ComplaintCluster(cluster_id="CL-971", title="Packaging Defect - Cereal Box", count=12, first_seen="Oct 22, 2023", last_seen="1d ago", confidence=0.6, severity="Low", sku="Packaging", defect_family="Damage", ai_summary="Likely transit damage, monitoring.")
        ]
        db.add_all(clusters)
        
        tickets = [
            InvestigationTicket(ticket_id="TKT-8921", cluster_id="CL-992", timestamp="Oct 26, 10:42 AM", content="Found a sharp piece of metal while eating my beans. Luckily I didn't swallow it. Completely unacceptable.", severity="High Severity", associated_sku="CB-15-ORG"),
            InvestigationTicket(ticket_id="TKT-8894", cluster_id="CL-992", timestamp="Oct 25, 03:15 PM", content="There was something hard in the can, almost broke a tooth. Need someone to call me back immediately.", severity="Medium", associated_sku="CB-15-LOW"),
            InvestigationTicket(ticket_id="TKT-8850", cluster_id="CL-992", timestamp="Oct 24, 08:20 AM", content="Opened the can and noticed a strange metallic smell, poured it out and saw what looked like a machine screw at the bottom.", severity="High Severity", associated_sku="CB-15-ORG")
        ]
        db.add_all(tickets)
        db.commit()
        
    if db.query(ResolutionAction).count() == 0:
        # New Mock Data
        actions = [
            ResolutionAction(action_id="A-1", cluster_id="CL-992", batch_id="B-992-X", title="Quarantine Inventory (Northeast DC)", completed=1),
            ResolutionAction(action_id="A-2", cluster_id="CL-992", batch_id="B-992-X", title="Notify Supplier (AgriCorp Ltd)", completed=0),
            ResolutionAction(action_id="A-3", cluster_id="CL-992", batch_id="B-992-X", title="Draft Recall Notice", completed=0)
        ]
        db.add_all(actions)
        
        draft = SupplierNotice(
            notice_id="N-1", cluster_id="CL-992", status="draft", 
            content="URGENT: Quality Control Notice - Batch B-992-X\n\nDear AgriCorp Quality Team,\n\nWe are writing to notify you of a critical anomaly detected in our latest intake. Our system has flagged 84 complaints regarding \"foreign objects (glass)\" in Canned Beans traced back to Batch B-992-X supplied by your facility.\n\nImmediate actions required:\n\n- Halt distribution of any remaining stock from Batch B-992-X.\n- Initiate a root cause investigation on line 4 of your processing facility.\n- Provide an incident report within 24 hours.\n\nWe have preemptively quarantined affected inventory in our Northeast DC."
        )
        db.add(draft)
        
        logs = [
            ExecutionLog(log_id="L-1", cluster_id="CL-992", message="System completed Quarantine Inventory", timestamp="Today, 10:42 AM", status="completed"),
            ExecutionLog(log_id="L-2", cluster_id="CL-992", message="Awaiting further actions...", timestamp="", status="pending")
        ]
        db.add_all(logs)
        
        nodes = [
            TraceNode(node_id="TN-1", batch_id="QC-7742-X", name="Alpha Composite", type="supplier", lot="RM-88", status="NORMAL", parent_ids="", details="Passed Inspection"),
            TraceNode(node_id="TN-3", batch_id="QC-7742-X", name="Catalyst-Z", type="supplier", lot="RM-102", status="SOURCE", parent_ids="", details="SOURCE OF ANOMALY"),
            TraceNode(node_id="TN-2", batch_id="QC-7742-X", name="Core Module 01", type="processing", lot="ASSY-9", status="NORMAL", parent_ids="TN-1", details="Operator: S. Jenkins • Station 4"),
            TraceNode(node_id="TN-4", batch_id="QC-7742-X", name="Thermal Housing", type="processing", lot="ASSY-12", status="IMPLICATED", parent_ids="TN-3", details="RECALL REQ | 12 UNITS")
        ]
        db.add_all(nodes)
        
        db.commit()

@app.get("/api/dashboard/stats")
def get_stats():
    return {
        "totalIntake": 1248,
        "activeClusters": 4,
        "suppliersAtRisk": 2
    }

@app.get("/api/clusters")
def get_clusters(db: Session = Depends(get_db)):
    return db.query(ComplaintCluster).all()

@app.get("/api/clusters/{cluster_id}")
def get_cluster(cluster_id: str, db: Session = Depends(get_db)):
    cluster = db.query(ComplaintCluster).filter(ComplaintCluster.cluster_id == cluster_id).first()
    tickets = db.query(InvestigationTicket).filter(InvestigationTicket.cluster_id == cluster_id).all()
    return {"cluster": cluster, "tickets": tickets}

@app.post("/api/chat")
def chat_endpoint(req: AgentRequest):
    response_text = run_agentic_rca(req.message, req.cluster_id)
    return {"reply": response_text}

class ActionUpdate(BaseModel):
    completed: int

class DraftUpdate(BaseModel):
    content: str
    
@app.get("/api/resolutions/{cluster_id}")
def get_resolution_hub(cluster_id: str, db: Session = Depends(get_db)):
    actions = db.query(ResolutionAction).filter(ResolutionAction.cluster_id == cluster_id).all()
    draft = db.query(SupplierNotice).filter(SupplierNotice.cluster_id == cluster_id).first()
    logs = db.query(ExecutionLog).filter(ExecutionLog.cluster_id == cluster_id).all()
    batch_id = actions[0].batch_id if actions else "UNKNOWN"
    return {"batch_id": batch_id, "actions": actions, "draft": draft, "logs": logs}

@app.post("/api/resolutions/action/{action_id}")
def update_action(action_id: str, req: ActionUpdate, db: Session = Depends(get_db)):
    action = db.query(ResolutionAction).filter(ResolutionAction.action_id == action_id).first()
    if action:
        action.completed = req.completed
        db.commit()
    return {"status": "success"}

@app.post("/api/resolutions/{cluster_id}/draft")
def update_draft(cluster_id: str, req: DraftUpdate, db: Session = Depends(get_db)):
    draft = db.query(SupplierNotice).filter(SupplierNotice.cluster_id == cluster_id).first()
    if draft:
        draft.content = req.content
        db.commit()
    return {"status": "success"}

@app.get("/api/traceability/{batch_id}")
def get_traceability(batch_id: str, db: Session = Depends(get_db)):
    nodes = db.query(TraceNode).filter(TraceNode.batch_id == batch_id).all()
    return {"nodes": nodes}

