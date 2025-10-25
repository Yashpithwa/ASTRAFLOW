from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pandas as pd
import shap

app = Flask(__name__)
CORS(app)

# Load dataset & train model
df = pd.read_csv("spam_mail.csv")  # columns: 'Category', 'Masseges'
df['label_num'] = df['Category'].map({'ham': 0, 'spam': 1})

vectorizer = TfidfVectorizer(max_features=5000)
X = vectorizer.fit_transform(df['Masseges'])
y = df['label_num']

model = LogisticRegression()
model.fit(X, y)

# SHAP Explainer
explainer = shap.LinearExplainer(model, X, feature_perturbation="interventional")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)
        text = data.get("text", "")
        if not text:
            return jsonify({"error": "Text is required"}), 400

        X_vec = vectorizer.transform([text])
        prob = model.predict_proba(X_vec)[0][1]
        label = "spam" if prob > 0.5 else "not spam"
        confidence = round(prob * 100, 2)

        # SHAP explanation
        shap_values = explainer.shap_values(X_vec)[0]
        words = vectorizer.get_feature_names_out()
        word_importance = sorted(
            zip(words, shap_values),
            key=lambda x: abs(x[1]),
            reverse=True
        )[:3]  # top 3 words

        top_words = [{"word": w, "impact": round(val, 4)} for w, val in word_importance if val != 0]

        return jsonify({
            "label": label,
            "confidence": confidence,
            "top_words": top_words
        })

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Failed to process text"}), 500

if __name__ == "__main__":
    app.run(port=7000, debug=True)
