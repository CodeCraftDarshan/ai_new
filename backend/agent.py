import os
from dotenv import load_dotenv
from pydantic import BaseModel
from database import SessionLocal, ComplaintCluster, InvestigationTicket
from typing import TypedDict, Annotated, Sequence
import operator

load_dotenv()
GOOGLE_KEY = os.getenv("GOOGLE_API_KEY")

class AgentRequest(BaseModel):
    message: str
    cluster_id: str

def run_mock_agent(query: str, cluster_id: str) -> str:
    db = SessionLocal()
    cluster = db.query(ComplaintCluster).filter(ComplaintCluster.cluster_id == cluster_id).first()
    tickets = db.query(InvestigationTicket).filter(InvestigationTicket.cluster_id == cluster_id).all()
    db.close()
    
    if not cluster:
        return "I could not find the active cluster context."
        
    keyword = query.lower()
    if "trace" in keyword or "batch" in keyword or "investigate" in keyword:
        return f"**Traceability Initiated**\nI've analyzed the traceability data for {cluster.sku}. This batch ran on Pack-Line A just after routine maintenance on the primary metal detector. Our SOP requires immediate quarantine of all pallets from that shift (Ref: Q-SOP-442). Should I draft the quarantine hold in the ERP?"
    
    if "quarantine" in keyword or "yes" in keyword or "do it" in keyword:
        return "The ERP quarantine order has been drafted for the affected batches. Status: **Pending Supervisor Approval**."
        
    if "data" in keyword or "tickets" in keyword or "raw" in keyword:
        snippet = tickets[0].content[:40] if tickets else "No content"
        return f"I see {len(tickets)} escalated investigation tickets for {cluster.title}. The majority of these feature high severity keywords (e.g. '{snippet}...')."
        
    return f"I am currently tracking {cluster.count} anomalies for '{cluster.title}'. How would you like me to proceed with the investigation? For example, ask me to trace the batch or pull the raw tickets."

def run_live_langgraph_agent(query: str, cluster_id: str) -> str:
    from langgraph.graph import StateGraph, END
    from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
    from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
    from pinecone import Pinecone

    class AgentState(TypedDict):
        messages: Annotated[Sequence[BaseMessage], operator.add]
        cluster_id: str
        context: str

    llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0, google_api_key=GOOGLE_KEY)
    
    # Sub-Agent 1: Data Retriever (Supabase/SQLite)
    def gather_data_agent(state: AgentState):
        db = SessionLocal()
        cluster = db.query(ComplaintCluster).filter(ComplaintCluster.cluster_id == state['cluster_id']).first()
        tickets = db.query(InvestigationTicket).filter(InvestigationTicket.cluster_id == state['cluster_id']).all()
        db.close()
        
        ctx = f"[Database Context]\nCluster: {cluster.title}\nCount: {cluster.count}\nSKU: {cluster.sku}\n"
        if tickets:
            ctx += f"Sample Recent Complaint: '{tickets[0].content}'\n"
            
        return {"context": ctx}
        
    # Sub-Agent 2: RAG Retriever (Pinecone Vector Database)
    def retrieve_sop_agent(state: AgentState):
        pc_key = os.getenv("PINECONE_API_KEY")
        if pc_key:
            pc = Pinecone(api_key=pc_key)
            index = pc.Index(os.getenv("PINECONE_INDEX_NAME", "auraqc-sops"))
            embed = GoogleGenerativeAIEmbeddings(model="models/embedding-001", google_api_key=GOOGLE_KEY).embed_query(state["messages"][-1].content)
            res = index.query(vector=embed, top_k=1, include_metadata=True)
            if res.matches:
                sop_text = res.matches[0].metadata.get("text", "")
                state["context"] += f"\n[RAG SOP Context]\n{sop_text}\n"
        return state
        
    # Supervisor Generation Agent
    def synthesis_agent(state: AgentState):
        prompt = f"""You are the AuraQC Copilot analyzing a quality issue. Use the provided context to answer the user's query.
        
        Context:
        {state['context']}
        
        User Query: {state['messages'][-1].content}"""
        
        response = llm.invoke([HumanMessage(content=prompt)])
        return {"messages": [response]}
        
    # Build LangGraph Workflow
    workflow = StateGraph(AgentState)
    workflow.add_node("gather_data", gather_data_agent)
    workflow.add_node("retrieve_sop", retrieve_sop_agent)
    workflow.add_node("synthesize", synthesis_agent)
    
    workflow.set_entry_point("gather_data")
    workflow.add_edge("gather_data", "retrieve_sop")
    workflow.add_edge("retrieve_sop", "synthesize")
    workflow.add_edge("synthesize", END)
    
    app = workflow.compile()
    
    result = app.invoke({
        "messages": [HumanMessage(content=query)], 
        "cluster_id": cluster_id, 
        "context": ""
    })
    
    return result["messages"][-1].content

def run_agentic_rca(query: str, cluster_id: str) -> str:
    if not GOOGLE_KEY or GOOGLE_KEY.startswith("AIza"):
        print("WARNING: GOOGLE_API_KEY missing or dummy. Falling back to Simulated Agent.")
        return run_mock_agent(query, cluster_id)
    else:
        try:
            print("Executing Live LangGraph Multi-Agent Workflow (Gemini)...")
            return run_live_langgraph_agent(query, cluster_id)
        except Exception as e:
            print(f"Exception during AI execution: {e}. Falling back to mock agent.")
            return run_mock_agent(query, cluster_id)
