from transformers import pipeline
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load model once
sentiment_pipeline = pipeline("sentiment-analysis")

@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        data = request.get_json(force=True)
        emails = data.get("emails", [])
        results = []

        for email in emails:
            text = email.get("body") or email.get("snippet") or ""
            output = sentiment_pipeline(text[:512])[0]  # truncate long text
            label = output["label"].lower()
            score = round(output["score"], 2)

            results.append({
                "id": email.get("id"),
                "subject": email.get("subject", "No Subject"),
                "from": email.get("from", "Unknown"),
                "score": score,
                "sentiment": label
            })

        return jsonify(results), 200

    except Exception as e:
        print("Error in sentiment analysis:", e)
        return jsonify({"error": "Failed to analyze emails"}), 500


if __name__ == "__main__":
    app.run(port=8000, debug=True)
