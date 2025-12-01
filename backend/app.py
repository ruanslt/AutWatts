from flask import Flask, request, jsonify
import json
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Estado dos usuários
user_state = {}

# ---------------- SISTEMA DE ARQUIVO -------------------

def load_flow():
    if not os.path.exists("data.json"):
        return []
    with open("data.json", "r") as f:
        return json.load(f)

def save_flow(data):
    with open("data.json", "w") as f:
        json.dump(data, f, indent=4)


# -------------------- FRONT-END ------------------------

@app.route("/flow", methods=["GET"])
def get_flow():
    return jsonify(load_flow())

@app.route("/flow", methods=["POST"])
def update_flow():
    save_flow(request.json)
    return jsonify({"status": "ok"})


# -------------------- WHATSAPP LOGIC -------------------

def get_node(nodes, node_id):
    for n in nodes:
        if n["id"] == node_id:
            return n
    return None

def get_next_node(edges, current_id):
    for e in edges:
        if e["source"] == current_id:
            return e["target"]
    return None

@app.route("/msg", methods=["POST"])
def msg():
    data = request.json
    sender = data["sender"]
    text = data["text"].strip()

    flow = load_flow()

    # Separar nós e edges
    nodes = [n for n in flow if "type" in n]
    edges = [e for e in flow if "source" in e]

    # Se nunca existiu fluxo
    if len(nodes) == 0:
        return jsonify({"reply": "Nenhum fluxo foi configurado ainda."})

    # Se o usuário está começando
    if sender not in user_state:
        user_state[sender] = {"node": nodes[0]["id"]}

    # Node atual
    current_id = user_state[sender]["node"]
    node = get_node(nodes, current_id)

    if not node:
        return jsonify({"reply": "Erro no fluxo: nó não encontrado."})

    # Se nó é mensagem simples → apenas envia e vai para o próximo
    if node["type"] == "message":
        reply = node["data"]["text"]
        next_node = get_next_node(edges, current_id)

        if next_node:
            user_state[sender]["node"] = next_node
        else:
            del user_state[sender]  # final do fluxo

        return jsonify({"reply": reply})

    # Se nó é pergunta
    if node["type"] == "question":
        # Primeiro envia a pergunta
        options = node["data"]["options"]

        # Se usuário não enviou uma resposta válida → repetir pergunta
        if text not in options:
            msg = node["data"]["text"] + "\n\nOpções:\n"
            msg += "\n".join(options)
            return jsonify({"reply": msg})

        # Usuário escolheu uma opção válida
        next_node = get_next_node(edges, current_id)
        if next_node:
            user_state[sender]["node"] = next_node
        else:
            del user_state[sender]

        return jsonify({"reply": f"✔ Você escolheu: {text}"})


    return jsonify({"reply": "Bloco desconhecido."})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3001)
