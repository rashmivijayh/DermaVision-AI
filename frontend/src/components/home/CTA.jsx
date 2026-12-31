import React from "react";
import { useNavigate } from "react-router-dom";
import "./CTA.css";
import { FaRocket } from "react-icons/fa";

const CTA = () => {

  const navigate = useNavigate();

  return (

    <section className="cta-section" data-aos>

      <div className="cta-content">

        <span className="cta-badge">
          <FaRocket></FaRocket> Start Your Skin Analysis
        </span>

        <h2>
          Ready to Detect Skin Diseases
          <span> with AI?</span>
        </h2>

        <p>
          Upload a skin image and receive an intelligent prediction
          within seconds. Fast, secure and powered by Deep Learning.
        </p>

        <div className="cta-buttons">

          <button
            className="cta-primary"
            onClick={() => navigate("/skin-check")}
          >
            Analyze Skin
          </button>

          <button
            className="cta-secondary"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>

        </div>

      </div>

    </section>

  );

};

export default CTA;