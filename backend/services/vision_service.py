import base64
import os
import ollama
from dotenv import load_dotenv

load_dotenv()

class VisionService:
    def __init__(self):
        self.model = "llava" # Multi-modal model for Ollama

    def understand_image(self, image_bytes: bytes) -> str:
        """
        Uses Ollama (LLaVA) to understand the visual context of the meme.
        """
        try:
            # Note: Ollama expects the image as bytes or path
            response = ollama.chat(
                model=self.model,
                messages=[
                    {
                        "role": "user",
                        "content": "Describe this meme's visual elements: objects, people, facial expressions, emotions, and overall context. Be concise but thorough.",
                        "images": [image_bytes]
                    }
                ]
            )
            return response['message']['content']
        except Exception as e:
            print(f"Error in vision understanding with Ollama: {e}")
            return "Could not analyze the image visually. Make sure Ollama is running and LLaVA model is heart-broken... just kidding, it's probably missing."

# Singleton instance
vision_service = VisionService()
