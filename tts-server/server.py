from flask import Flask, request, send_file
import os
from TTS.api import TTS
import uuid

app = Flask(__name__)
os.makedirs("output", exist_ok=True)

try:
    tts = TTS(model_name="tts_models/es/css10/vits", progress_bar=True, gpu=False)
except Exception as e:
    print("Error cargando modelo:", e)
    raise

@app.route("/tts", methods=["POST"])
def tts_endpoint():
    data = request.get_json()
    text = data.get("text", "No hay mensaje disponible")
    
    filename = f"output_{uuid.uuid4()}.wav"
    output_path = os.path.join("output", filename)

    try:
        tts.tts_to_file(text=text, file_path=output_path)
        return send_file(output_path, mimetype="audio/wav")
    except Exception as e:
        print("Error generando audio:", e)
        return {"error": "Hubo un problema generando el audio"}, 500

if __name__ == "__main__":
    app.run(port=5001)