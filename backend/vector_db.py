# vector_db.py
# Manages connection, indexing, and querying of the vector database (e.g., Pinecone).

from pinecone import Pinecone, ServerlessSpec
import os

def initialize_pinecone():
    """
    Initializes and returns a connection to the Pinecone index.
    """
    api_key = os.environ.get("PINECONE_API_KEY")
    if not api_key:
        raise ValueError("PINECONE_API_KEY environment variable not set.")
        
    pc = Pinecone(api_key=api_key)
    index_name = "insightify-products"

    if index_name not in pc.list_indexes().names():
        pc.create_index(
            name=index_name,
            dimension=384, # Example dimension for text embeddings
            metric="cosine",
            spec=ServerlessSpec(cloud="aws", region="us-east-1")
        )
    
    return pc.Index(index_name)

def upsert_embeddings(index, ids, embeddings):
    """
    Uploads embeddings to the Pinecone index in batches.
    """
    print(f"Upserting {len(embeddings)} embeddings to the index...")
    index.upsert(vectors=zip(ids, embeddings))
    print("Upsert complete.")

def search_similar(index, query_embedding, top_k=5):
    """
    Performs a semantic search on the index.
    """
    print(f"Searching for top {top_k} similar items...")
    results = index.query(vector=query_embedding, top_k=top_k)
    return results['matches']