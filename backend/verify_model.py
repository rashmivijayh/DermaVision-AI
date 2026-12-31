import os
import numpy as np
import tensorflow as tf

from flask import Flask, request, jsonify
from flask_cors import CORS

from werkzeug.utils import secure_filename

from PIL import Image, ImageOps


# ============================================================
# FLASK APP
# ============================================================

app = Flask(__name__)

CORS(
    app,
    resources={
        r"/*": {
            "origins": "*"
        }
    }
)


# ============================================================
# MODEL PATH
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

MODEL_PATH_KERAS = os.path.join(
    BASE_DIR,
    'model',
    'skinproscan_model_224_finetuned.keras'
)

MODEL_PATH_H5 = os.path.join(
    BASE_DIR,
    'model',
    'skinproscan_model_224_finetuned.h5'
)


# ============================================================
# CLASS NAMES
# ============================================================
#
# IMPORTANT:
# These MUST match the class_indices from training.
#
# Based on the mapping you currently provided:
#
# 0 = Cellulitis
# 1 = Impetigo
# 2 = Athlete's Foot
# 3 = Ringworm
#
# ============================================================

CLASS_NAMES = {
    0: "Cellulitis",
    1: "Impetigo",
    2: "Athlete's Foot",
    3: "Ringworm"
}


# ============================================================
# RECOMMENDATIONS
# ============================================================

RECOMMENDATIONS = {

    "Cellulitis": [
        "Keep the affected area clean and protected.",
        "Avoid scratching or irritating the affected skin.",
        "Seek medical attention promptly because cellulitis may require antibiotics."
    ],

    "Impetigo": [
        "Keep affected areas clean.",
        "Avoid scratching or touching the lesions.",
        "Avoid sharing towels and personal items.",
        "Consult a healthcare professional for appropriate treatment."
    ],

    "Athlete's Foot": [
        "Keep feet clean and completely dry.",
        "Change socks regularly.",
        "Wear breathable footwear.",
        "Consult a healthcare professional if symptoms persist."
    ],

    "Ringworm": [
        "Keep the affected area clean and dry.",
        "Avoid sharing towels and clothing.",
        "Avoid scratching the affected area.",
        "Consult a healthcare professional for appropriate antifungal treatment."
    ]
}


# ============================================================
# LOAD MODEL
# ============================================================

def load_cnn_model():

    model_paths = [
        MODEL_PATH_KERAS,
        MODEL_PATH_H5
    ]

    for model_path in model_paths:

        if not os.path.exists(model_path):
            print(
                f"Model not found: {model_path}"
            )
            continue

        try:

            print(
                f"Trying to load model: {model_path}"
            )

            model = tf.keras.models.load_model(
                model_path,
                compile=False
            )

            print(
                "========================================"
            )
            print(
                "CNN MODEL LOADED SUCCESSFULLY"
            )
            print(
                "========================================"
            )

            return model

        except Exception as error:

            print(
                f"Failed loading {model_path}"
            )

            print(
                "Error:",
                error
            )

    raise FileNotFoundError(
        "Could not load CNN model. "
        "Check backend/model directory."
    )


# ============================================================
# LOAD CNN
# ============================================================

model = load_cnn_model()


# ============================================================
# MODEL INFORMATION
# ============================================================

print("")
print("========================================")
print("CNN MODEL INFORMATION")
print("========================================")

print(
    "Input shape:",
    model.input_shape
)

print(
    "Output shape:",
    model.output_shape
)

print(
    "Number of classes:",
    len(CLASS_NAMES)
)

print(
    "Class mapping:"
)

for index, disease in CLASS_NAMES.items():

    print(
        f"{index} -> {disease}"
    )

print(
    "========================================"
)
print("")


# ============================================================
# UPLOAD FOLDER
# ============================================================

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    'uploads'
)

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

app.config[
    'UPLOAD_FOLDER'
] = UPLOAD_FOLDER


# ============================================================
# ALLOWED FILE TYPES
# ============================================================

ALLOWED_EXTENSIONS = {
    'png',
    'jpg',
    'jpeg',
    'webp'
}


def allowed_file(filename):

    return (
        '.' in filename
        and
        filename.rsplit(
            '.',
            1
        )[1].lower()
        in ALLOWED_EXTENSIONS
    )


# ============================================================
# IMAGE PREPROCESSING
# ============================================================

def preprocess_image(filepath):

    image = Image.open(filepath)

    # Correct smartphone orientation
    image = ImageOps.exif_transpose(
        image
    )

    # Convert to RGB
    image = image.convert(
        'RGB'
    )

    # Resize
    image = image.resize(
        (224, 224)
    )

    # Convert to NumPy
    image_array = np.array(
        image,
        dtype=np.float32
    )

    # IMPORTANT:
    # This assumes your CNN was trained
    # using pixel values between 0 and 1.
    image_array = image_array / 255.0

    # Add batch dimension
    image_array = np.expand_dims(
        image_array,
        axis=0
    )

    return image_array


# ============================================================
# PREDICTION
# ============================================================

@app.route(
    '/predict',
    methods=['POST']
)
def predict():

    filepath = None

    try:

        # -----------------------------------------------
        # CHECK FILE
        # -----------------------------------------------

        if (
            'file' not in request.files
            and
            'image' not in request.files
        ):

            return jsonify({
                "success": False,
                "error": "No image file uploaded"
            }), 400

        file = (
            request.files.get('file')
            or
            request.files.get('image')
        )

        if (
            not file
            or
            file.filename == ''
        ):

            return jsonify({
                "success": False,
                "error": "No selected file"
            }), 400

        # -----------------------------------------------
        # CHECK FILE TYPE
        # -----------------------------------------------

        if not allowed_file(
            file.filename
        ):

            return jsonify({
                "success": False,
                "error": "File type not allowed"
            }), 400

        # -----------------------------------------------
        # SAVE IMAGE
        # -----------------------------------------------

        filename = secure_filename(
            file.filename
        )

        filepath = os.path.join(
            app.config[
                'UPLOAD_FOLDER'
            ],
            filename
        )

        file.save(filepath)

        print("")
        print(
            "========================================"
        )

        print(
            "NEW IMAGE RECEIVED"
        )

        print(
            "File:",
            filename
        )

        print(
            "========================================"
        )

        # -----------------------------------------------
        # PREPROCESS
        # -----------------------------------------------

        image_array = preprocess_image(
            filepath
        )

        print(
            "Image shape:",
            image_array.shape
        )

        # -----------------------------------------------
        # CNN PREDICTION
        # -----------------------------------------------

        prediction = model.predict(
            image_array,
            verbose=0
        )

        probabilities = prediction[0]

        print("")
        print(
            "RAW CNN OUTPUT:"
        )

        print(
            probabilities
        )

        # -----------------------------------------------
        # PREDICTED INDEX
        # -----------------------------------------------

        predicted_class = int(
            np.argmax(
                probabilities
            )
        )

        confidence = float(
            probabilities[
                predicted_class
            ]
        )

        predicted_disease = CLASS_NAMES.get(
            predicted_class,
            "Unknown"
        )

        # -----------------------------------------------
        # PRINT RESULT
        # -----------------------------------------------

        print("")
        print(
            "PREDICTED CLASS:",
            predicted_class
        )

        print(
            "PREDICTED DISEASE:",
            predicted_disease
        )

        print(
            "CONFIDENCE:",
            confidence
        )

        # -----------------------------------------------
        # ALL PREDICTIONS
        # -----------------------------------------------

        all_predictions = []

        for index, probability in enumerate(
            probabilities
        ):

            disease = CLASS_NAMES.get(
                index,
                f"Class {index}"
            )

            all_predictions.append({

                "disease": disease,

                "class": index,

                "confidence":
                    float(probability),

                "percentage":
                    round(
                        float(probability) * 100,
                        2
                    )
            })

        # Highest probability first
        all_predictions.sort(
            key=lambda x:
                x["confidence"],
            reverse=True
        )

        # -----------------------------------------------
        # DELETE TEMP FILE
        # -----------------------------------------------

        if (
            filepath
            and
            os.path.exists(filepath)
        ):

            os.remove(filepath)

            filepath = None

        # -----------------------------------------------
        # RESPONSE
        # -----------------------------------------------

        return jsonify({

            "success": True,

            "disease":
                predicted_disease,

            "class":
                predicted_class,

            "confidence":
                confidence,

            "percentage":
                round(
                    confidence * 100,
                    2
                ),

            "allPredictions":
                all_predictions,

            "recommendations":
                RECOMMENDATIONS.get(
                    predicted_disease,
                    []
                ),

            "message":
                "CNN prediction successful"
        })

    except Exception as error:

        print("")
        print(
            "========================================"
        )

        print(
            "PREDICTION ERROR"
        )

        print(
            str(error)
        )

        print(
            "========================================"
        )

        # Cleanup
        if (
            filepath
            and
            os.path.exists(filepath)
        ):

            try:
                os.remove(filepath)
            except:
                pass

        return jsonify({

            "success": False,

            "error":
                str(error)

        }), 500


# ============================================================
# HEALTH CHECK
# ============================================================

@app.route(
    '/health',
    methods=['GET']
)
def health():

    return jsonify({

        "status": "OK",

        "model_loaded":
            model is not None,

        "model_input":
            str(model.input_shape),

        "model_output":
            str(model.output_shape),

        "classes":
            CLASS_NAMES

    })


# ============================================================
# START SERVER
# ============================================================

if __name__ == '__main__':

    print("")
    print(
        "========================================"
    )

    print(
        "Starting Skin Disease CNN Service"
    )

    print(
        "Port: 8000"
    )

    print(
        "========================================"
    )

    app.run(
        host='0.0.0.0',
        port=8000,
        debug=False
    )