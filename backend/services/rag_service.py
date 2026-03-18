import os
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
from typing import List

class RAGService:
    def __init__(self):
        # Using a popular, lightweight local embedding model
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.dimension = self.model.get_sentence_embedding_dimension()
        self.index = faiss.IndexFlatL2(self.dimension)
        self.metadata = []

    def get_embedding(self, text: str) -> List[float]:
        """
        Gets the embedding for a given text using SentenceTransformers locally.
        """
        embedding = self.model.encode(text)
        return embedding.tolist()

    def add_reference(self, text: str, metadata: str):
        """
        Adds a reference to the vector database.
        """
        embedding = self.get_embedding(text)
        self.index.add(np.array([embedding]).astype('float32'))
        self.metadata.append(metadata)

    def retrieve_references(self, query: str, top_k: int = 3) -> List[str]:
        """
        Retrieves the top K relevant references for a query.
        """
        if self.index.ntotal == 0:
            return []
            
        query_embedding = self.get_embedding(query)
        distances, indices = self.index.search(np.array([query_embedding]).astype('float32'), top_k)
        
        results = []
        for idx in indices[0]:
            if idx != -1 and idx < len(self.metadata):
                results.append(self.metadata[idx])
        return results

# Singleton instance
rag_service = RAGService()
