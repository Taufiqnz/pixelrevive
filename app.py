from flask import Flask, render_template, request
import os
from image_processor import upscale_image

app = Flask(__name__)

UPLOAD_FOLDER = os.path.join(app.root_path, "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

OUTPUT_FOLDER = os.path.join(app.root_path, "outputs")
os.makedirs(OUTPUT_FOLDER, exist_ok=True)
app.config["OUTPUT_FOLDER"] = OUTPUT_FOLDER

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/upload", methods=["POST"])
def upload():

    file = request.files["image"]

    input_path = os.path.join(
        app.config["UPLOAD_FOLDER"],
        file.filename
    )

    output_filename = "upscaled_" + file.filename

    output_path = os.path.join(
        app.config["OUTPUT_FOLDER"],
        output_filename
    )

    file.save(input_path)

    upscale_image(input_path, output_path)

    return {
        "success": True,
        "filename": output_filename
    }


if __name__ == "__main__":
    app.run(debug=True)