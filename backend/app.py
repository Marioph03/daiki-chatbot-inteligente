from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

OLLAMA_URL = "http://localhost:11434/api/chat"

conversation_history = []

@app.route("/chat", methods=["POST"])
def chat():

    data = request.json
    user_message = data["message"]

    conversation_history.append({
        "role": "user",
        "content": user_message
    })

    payload = {
        "model": "mistral",
        "messages": conversation_history,
        "stream": False
    }

    response = requests.post(OLLAMA_URL, json=payload)

    result = response.json()

    assistant_message = result["message"]["content"]

    conversation_history.append({
        "role": "assistant",
        "content": assistant_message
    })

    return jsonify({
        "response": assistant_message
    })

@app.route("/reset", methods=["POST"])
def reset_chat():
    global conversation_history
    conversation_history = []

    return jsonify({
        "message": "Conversación reiniciada"
    })

if __name__ == "__main__":
    app.run(debug=True)