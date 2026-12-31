import React from "react";
import { useNavigate } from "react-router-dom";
import "./DiseaseSection.css";

const diseases = [
  {
    title: "Acne",
    icon: "🦠",
    desc: "Common skin condition causing pimples and inflammation.",
    path: "/disease/acne",
  },
  {
    title: "Cellulitis",
    icon: "🩹",
    desc: "A bacterial infection affecting the deeper layers of skin.",
    path: "/disease/cellulitis",
  },
  {
    title: "Impetigo",
    icon: "🧫",
    desc: "A contagious bacterial skin infection common in children.",
    path: "/disease/impetigo",
  },
  {
    title: "Ringworm",
    icon: "🍄",
    desc: "A fungal infection causing circular itchy rashes.",
    path: "/disease/ringworm",
  },
  {
    title: "Athlete's Foot",
    icon: "🦶",
    desc: "A fungal infection affecting the feet and toes.",
    path: "/disease/athletes-foot",
  },
];

const DiseaseSection = () => {
  const navigate = useNavigate();

  return (
    <section className="disease-section">
      <div className="section-title">
        <span>Diseases</span>
        <h2>Skin Diseases We Detect</h2>
        <p>
          Our AI model helps identify common bacterial and fungal skin diseases.
        </p>
      </div>

      <div className="disease-grid">
        {diseases.map((disease, index) => (
          <div className="disease-card" key={index}>
            <div className="disease-icon">{disease.icon}</div>

            <h3>{disease.title}</h3>

            <p>{disease.desc}</p>

            <button
              className="read-more-btn"
              onClick={() => navigate(disease.path)}
            >
              Read More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiseaseSection;