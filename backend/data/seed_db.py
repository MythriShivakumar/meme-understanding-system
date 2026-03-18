from services.rag_service import rag_service

def seed_data():
    sample_references = [
        ("Doge", "Origin: 2013, Kabosu the Shiba Inu. Used for internal monologues in broken English (Much wow, such speed). Symbols: Shiba Inu, Comic Sans."),
        ("Distracted Boyfriend", "Origin: 2015 stock photo by Antonio Guillem. Used to represent someone looking at a new thing while already having a thing. Symbols: Red dress, jealous girlfriend, distracted boyfriend."),
        ("No Cap", "Internet Slang: 'No cap' means 'no lie' or 'for real'. Derived from hip-hop culture, referring to gold teeth 'caps'."),
        ("Bet", "Internet Slang: 'Bet' is used as a term of agreement or 'yes'. Similar to 'for sure' or 'count on it'."),
        ("Hits Different", "Internet Slang: Used when something feels unique or more significant than usual. 'That morning coffee hits different'."),
        ("Fr fr", "Internet Slang: Short for 'For real, for real'. Used to emphasize truth or agreement."),
    ]
    
    for text, metadata in sample_references:
        rag_service.add_reference(text, metadata)
    
    print("Seeded sample data into FAISS index.")

if __name__ == "__main__":
    seed_data()
