import easyocr
import numpy as np
from PIL import Image
import io

class OCRService:
    def __init__(self):
        # Initialize the reader with English language
        # Note: In a production environment, you might want to load this once
        self.reader = easyocr.Reader(['en'])

    def extract_text(self, image_bytes: bytes) -> str:
        """
        Extracts text from image bytes using EasyOCR.
        """
        try:
            # Convert bytes to a format EasyOCR can read (numpy array)
            image = Image.open(io.BytesIO(image_bytes))
            image_np = np.array(image)
            
            # Perform OCR
            result = self.reader.readtext(image_np)
            
            # Extract and join the text parts
            extracted_text = " ".join([text for (bbox, text, prob) in result])
            return extracted_text.strip()
        except Exception as e:
            print(f"Error in OCR extraction: {e}")
            return ""

# Singleton instance
ocr_service = OCRService()
