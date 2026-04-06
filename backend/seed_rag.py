import os
from dotenv import load_dotenv
from pinecone import Pinecone, ServerlessSpec
from langchain_google_genai import GoogleGenerativeAIEmbeddings

load_dotenv()

def seed_pinecone():
    pc_key = os.getenv("PINECONE_API_KEY")
    google_key = os.getenv("GOOGLE_API_KEY")
    index_name = os.getenv("PINECONE_INDEX_NAME", "auraqc-sops")
    
    if not pc_key or not google_key:
        print("Required API keys missing. Please set PINECONE_API_KEY and GOOGLE_API_KEY.")
        return

    print(f"Connecting to Pinecone...")
    pc = Pinecone(api_key=pc_key)
    
    # Gemini embeddings normally operate at 768 dimensions
    DIMENSION = 768
    
    if index_name not in pc.list_indexes().names():
        print(f"Creating index '{index_name}'...")
        pc.create_index(
            name=index_name,
            dimension=DIMENSION,
            metric="cosine",
            spec=ServerlessSpec(cloud='aws', region='us-east-1')
        )
    
    index = pc.Index(index_name)
    
    # Mock SOP Documents to embed
    documents = [
        {"id": "sop-442", "text": "Q-SOP-442: If metal fragments are detected in canning lines (especially CB-15-ORG or CB-15-LOW), the Pack-Line must be halted. All pallets from the previous 4 hours must be put on Quarantine Hold in the ERP."},
        {"id": "sop-319", "text": "Q-SOP-319: Sour taste in dairy products indicates early spoilage often linked to temperature abuse in Northeast distribution centers. Inspect transit logs for temperature excursions."},
    ]
    
    print("Generating Gemini embeddings...")
    embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001", google_api_key=google_key)
    
    vectors = []
    for doc in documents:
        vec = embeddings.embed_query(doc["text"])
        vectors.append({
            "id": doc["id"],
            "values": vec,
            "metadata": {"text": doc["text"]}
        })
        
    print(f"Upserting {len(vectors)} vectors to Pinecone...")
    index.upsert(vectors=vectors)
    print("Seeding complete.")

if __name__ == "__main__":
    seed_pinecone()
