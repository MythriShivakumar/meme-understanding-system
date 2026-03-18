import os
import json
import ollama
from dotenv import load_dotenv
from typing import List, Dict, Any

load_dotenv()

class LLMService:
    def __init__(self):
        self.model = "llama3" # Text model for Ollama

    def generate_explanation(self, ocr_text: str, visual_context: str, retrieved_references: List[str]) -> Dict[str, Any]:
        """
        Generates a structured, humorous, Gen-Z style explanation of the meme using Ollama.
        """
        prompt = f"""
        Analyze the following meme information and provide a structured, humorous, Gen-Z style explanation.
        
        OCR Extracted Text: {ocr_text}
        Visual Context: {visual_context}
        Cultural References/Slang: {", ".join(retrieved_references)}
        
        Return the response in the following JSON format ONLY:
        {{
            "meme_summary": "A brief summary of what's happening",
            "template_detected": "The name of the meme template if recognized",
            "origin": "Brief origin story",
            "interpretations": ["Interpretation 1", "Interpretation 2", "Interpretation 3"],
            "slang_breakdown": ["Slang term: meaning"],
            "funny_explanation": "A witty, Gen-Z, slightly sarcastic but informative explanation. Use internet slang like 'no cap', 'fr', 'hits different', but don't force it."
        }}
        """
        
        try:
            response = ollama.chat(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an expert in internet culture and Gen-Z slang. You explain memes in a witty, sarcastic, yet informative way. Always return JSON."},
                    {"role": "user", "content": prompt}
                ],
                format="json"
            )
            return json.loads(response['message']['content'])
        except Exception as e:
            print(f"Error in LLM generation with Ollama: {e}")
            return {
                "meme_summary": "An error occurred during analysis.",
                "template_detected": "Unknown",
                "origin": "Unknown",
                "interpretations": [],
                "slang_breakdown": [],
                "funny_explanation": "Oops, the local AI tripped. No cap, something went wrong with the local server."
            }

# Singleton instance
llm_service = LLMService()
