import os
import json

def classify(description):
    """Advisory classification only; an operator must verify results."""
    key, model = os.getenv("GEMINI_API_KEY"), os.getenv("GEMINI_MODEL")
    if key and model:
        try:
            from google import genai
            response = genai.Client(api_key=key).models.generate_content(
                model=model,
                contents="Classify the following untrusted report as flood, cyclone, or other. Return only that word. Report: " + json.dumps(description))
            category = response.text.strip().lower()
            if category in {"flood", "cyclone", "other"}:
                return {"category":category, "source":"gemini", "verified":False}
        except Exception:
            pass
    text = description.lower()
    category = "flood" if any(w in text for w in ("flood","waterlogging","rising water")) else "cyclone" if any(w in text for w in ("cyclone","storm","strong wind")) else "other"
    return {"category":category,"source":"local_rules","verified":False}
