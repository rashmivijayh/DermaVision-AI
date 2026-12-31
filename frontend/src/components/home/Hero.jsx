import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";
import {
  FaBrain,
} from "react-icons/fa";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section" data-aos="fade-right">

      <div className="hero-left">

        <span className="hero-badge">
          <FaBrain /> AI Powered Healthcare
        </span>

        <h1>
          Detect Skin Diseases
          <span className="gradient-text"> Instantly </span>
          with Artificial Intelligence
        </h1>

        <p>
          DermaVision AI helps detect bacterial and fungal skin diseases
          using deep learning. Upload a skin image and receive an
          intelligent prediction within seconds.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/skin-check")}
          >
            🔍 Analyze Skin
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>

        </div>

      </div>

      <div className="hero-right">

  <div className="ai-dashboard">

    <div className="scan-header">
      <span>AI Skin Analysis</span>
      <span className="status">● Live</span>
    </div>


    <div className="skin-preview">
      <div className="scan-circle">
        🧬
      </div>
    </div>


    <div className="analysis-result">

      <div>
        <p>Detected Condition</p>
        <h3>Acne</h3>
      </div>


      <div>
        <p>Confidence</p>
        <h3>96%</h3>
      </div>

    </div>


    <button className="report-btn">
      View Full Report →
    </button>


  </div>


  <div className="floating-card top">
    ✓ CNN Model
  </div>


  <div className="floating-card bottom">
    ✓ Instant Prediction
  </div>


</div>

    </section>
  );
};

export default Hero;