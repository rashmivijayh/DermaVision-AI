import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PredictPage.css";
import { jsPDF } from "jspdf";
import API from "../api";

const PredictPage = () => {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // =========================================================
  // HANDLE IMAGE UPLOAD
  // =========================================================

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    const previewURL = URL.createObjectURL(file);

    setImage(previewURL);
    setImageFile(file);

    setResult(null);
    setError("");
  };

  // =========================================================
  // CNN ANALYSIS
  // =========================================================

  const handleAnalyze = async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);
      setError("");

      const formData = new FormData();

      formData.append("file", imageFile);

      console.log("=================================");
      console.log("Sending image to CNN backend...");
      console.log("File:", imageFile.name);
      console.log("Size:", imageFile.size);
      console.log("Type:", imageFile.type);
      console.log("=================================");

      const response = await API.post(
        "/quickcheck/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          timeout: 60000
        }
      );

      console.log("===== CNN RESPONSE =====");
      console.log(response);
      console.log("========================");

      // Axios interceptor returns response.data directly.
      const data = response;

      if (!data || data.success === false) {
        throw new Error(
          data?.error ||
          data?.details ||
          "CNN prediction failed."
        );
      }

      if (!data.disease) {
        throw new Error(
          "CNN returned no disease prediction."
        );
      }

      // =====================================================
      // FORMAT CNN RESULT
      // =====================================================

      const confidence =
        typeof data.confidence === "number"
          ? data.confidence
          : 0;

      const confidencePercentage =
        confidence <= 1
          ? Math.round(confidence * 100)
          : Math.round(confidence);

      let riskLevel = "Low";

      if (confidencePercentage < 60) {
        riskLevel = "High";
      } else if (confidencePercentage < 80) {
        riskLevel = "Medium";
      }

      // =====================================================
      // RESULT
      // =====================================================

      setResult({
        disease: data.disease,
        class: data.class,
        confidence: confidencePercentage,
        riskLevel: riskLevel,
        recommendations: Array.isArray(data.recommendations)
          ? data.recommendations
          : [],
        allPredictions: Array.isArray(data.allPredictions)
          ? data.allPredictions
          : [],
        message:
          data.message ||
          "Prediction completed successfully."
      });

    } catch (err) {
      console.error("===== CNN ANALYSIS ERROR =====");
      console.error(err);
      console.error("==============================");

      let errorMessage =
        "Unable to analyze the image.";

      if (err.response?.data?.error) {
        errorMessage = err.response.data.error;
      } else if (err.response?.data?.details) {
        errorMessage = err.response.data.details;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // DOWNLOAD REPORT
  // =========================================================

  const downloadReport = () => {
    if (!result) {
      return;
    }

    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);

    doc.text(
      "DermaVision AI",
      20,
      20
    );

    doc.setFontSize(16);

    doc.text(
      "Skin Disease Analysis Report",
      20,
      35
    );

    doc.setLineWidth(0.5);

    doc.line(
      20,
      40,
      190,
      40
    );

    doc.setFontSize(12);

    // Disease
    doc.setFont("helvetica", "bold");

    doc.text(
      "Disease:",
      20,
      55
    );

    doc.setFont("helvetica", "normal");

    doc.text(
      result.disease,
      70,
      55
    );

    // Confidence
    doc.setFont("helvetica", "bold");

    doc.text(
      "Confidence:",
      20,
      70
    );

    doc.setFont("helvetica", "normal");

    doc.text(
      `${result.confidence}%`,
      70,
      70
    );

    // Risk
    doc.setFont("helvetica", "bold");

    doc.text(
      "Risk Level:",
      20,
      85
    );

    doc.setFont("helvetica", "normal");

    doc.text(
      result.riskLevel,
      70,
      85
    );

    // Description
    doc.setFont("helvetica", "bold");

    doc.text(
      "Prediction:",
      20,
      105
    );

    doc.setFont("helvetica", "normal");

    const description =
      `The CNN model predicted ${result.disease} ` +
      `with a confidence of ${result.confidence}%.`;

    const descriptionLines =
      doc.splitTextToSize(
        description,
        165
      );

    doc.text(
      descriptionLines,
      20,
      115
    );

    // Recommendations
    let currentY = 140;

    doc.setFont("helvetica", "bold");

    doc.text(
      "Precautions:",
      20,
      currentY
    );

    currentY += 10;

    doc.setFont("helvetica", "normal");

    if (
      result.recommendations &&
      result.recommendations.length > 0
    ) {
      result.recommendations.forEach(
        (recommendation) => {
          const lines =
            doc.splitTextToSize(
              `• ${recommendation}`,
              165
            );

          doc.text(
            lines,
            25,
            currentY
          );

          currentY +=
            lines.length * 7 + 3;
        }
      );
    } else {
      doc.text(
        "Please consult a qualified dermatologist.",
        25,
        currentY
      );
    }

    doc.setFontSize(10);

    doc.text(
      "Generated by DermaVision AI",
      20,
      270
    );

    doc.text(
      "This report is for preliminary assistance and is not a medical diagnosis.",
      20,
      278
    );

    doc.save(
      "DermaVision_AI_Report.pdf"
    );
  };

  // =========================================================
  // BOOK APPOINTMENT
  // =========================================================

  const handleAppointment = () => {
    navigate("/AppointmentPage");
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <section className="predict-section">

      {/* HEADER */}

      <div className="predict-header">

        <h1>
          AI Skin Disease Detection
        </h1>

        <p>
          Upload a skin image and let our CNN model
          analyze it in seconds.
        </p>

      </div>

      {/* MAIN CONTAINER */}

      <div className="predict-container">

        {/* UPLOAD CARD */}

        <div className="upload-card">

          <h2>
            Upload Image
          </h2>

          <label className="upload-box">

            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              hidden
              onChange={handleImage}
            />

            {image ? (

              <img
                src={image}
                alt="Skin preview"
                className="preview-image"
              />

            ) : (

              <>
                <h1>
                  📤
                </h1>

                <p>
                  Click to Upload
                </p>

                <small>
                  JPG, JPEG, PNG or WEBP
                </small>
              </>

            )}

          </label>

          {/* ERROR */}

          {error && (
            <div
              style={{
                marginTop: "15px",
                padding: "12px 15px",
                borderRadius: "10px",
                background: "#fee2e2",
                color: "#b91c1c",
                fontSize: "14px"
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {/* ANALYZE BUTTON */}

          <button
            className="analyze-btn"
            onClick={handleAnalyze}
            disabled={!imageFile || loading}
          >
            {loading
              ? "Analyzing..."
              : "Analyze with AI"}
          </button>

        </div>

        {/* RESULT CARD */}

        <div className="result-card">

          <h2>
            Prediction Result
          </h2>

          {/* WAITING */}

          {!loading && !result && (

            <div className="waiting-box">

              <h3>
                🤖 AI Ready
              </h3>

              <p>
                Upload a skin image and click
                <strong> Analyze with AI </strong>
                to begin the CNN analysis.
              </p>

            </div>

          )}

          {/* LOADING */}

          {loading && (

            <div className="loading-box">

              <div className="loader"></div>

              <h3>
                Analyzing Image...
              </h3>

              <p>
                Your image is being processed
                by the CNN model.
              </p>

              <p
                style={{
                  marginTop: "10px",
                  fontSize: "13px"
                }}
              >
                Please wait...
              </p>

            </div>

          )}

          {/* RESULT */}

          {!loading && result && (

            <>

              {/* DISEASE */}

              <div className="result-box">

                <h3>
                  🦠 Disease
                </h3>

                <p>
                  {result.disease}
                </p>

              </div>

              {/* CONFIDENCE */}

              <div className="result-box">

                <h3>
                  📊 Confidence
                </h3>

                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${result.confidence}%`
                    }}
                  >
                    {result.confidence}%
                  </div>

                </div>

              </div>

              {/* RISK */}

              <div className="result-box">

                <h3>
                  🟢 Risk Level
                </h3>

                <span
                  className={`risk-badge ${
                    result.riskLevel === "Low"
                      ? "low"
                      : result.riskLevel === "Medium"
                        ? "medium"
                        : "high"
                  }`}
                >
                  {result.riskLevel} Risk
                </span>

              </div>

              {/* MODEL CLASS */}

              <div className="result-box">

                <h3>
                  🔢 CNN Class
                </h3>

                <p>
                  Class {result.class}
                </p>

              </div>

              {/* RECOMMENDATIONS */}

              <div className="result-box">

                <h3>
                  💡 Precautions
                </h3>

                {result.recommendations.length > 0 ? (

                  <ul className="tips-list">

                    {result.recommendations.map(
                      (recommendation, index) => (

                        <li key={index}>
                          {recommendation}
                        </li>

                      )
                    )}

                  </ul>

                ) : (

                  <p>
                    Please consult a qualified
                    dermatologist for further evaluation.
                  </p>

                )}

              </div>

              {/* ALL PREDICTIONS */}

              {result.allPredictions.length > 0 && (

                <div className="result-box">

                  <h3>
                    📈 Model Predictions
                  </h3>

                  <ul className="tips-list">

                    {result.allPredictions.map(
                      (prediction, index) => {

                        const percentage =
                          prediction.confidence <= 1
                            ? Math.round(
                                prediction.confidence * 100
                              )
                            : Math.round(
                                prediction.confidence
                              );

                        return (
                          <li key={index}>

                            <strong>
                              {prediction.disease}
                            </strong>

                            {" - "}

                            {percentage}%

                          </li>
                        );
                      }
                    )}

                  </ul>

                </div>

              )}

              {/* BUTTONS */}

              <div className="button-group">

                <button
                  className="report-btn"
                  onClick={downloadReport}
                >
                  📄 Download Report
                </button>

                <button
                  className="appointment-btn"
                  onClick={handleAppointment}
                >
                  👨‍⚕️ Book Appointment
                </button>

              </div>

            </>

          )}

        </div>

      </div>

    </section>
  );
};

export default PredictPage;
