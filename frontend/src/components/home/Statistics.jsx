import React from "react";
import "./Statistics.css";

const stats = [
  {
    number: "50K+",
    label: "Skin Analyses"
  },
  {
    number: "96%",
    label: "AI Accuracy"
  },
  {
    number: "25+",
    label: "Skin Conditions"
  },
  {
    number: "24/7",
    label: "AI Availability"
  }
];

const Statistics = () => {
  return (
    <section className="statistics-section" data-aos="zoom-in">

      <div className="statistics-container">

        {stats.map((stat, index) => (

          <div className="stat-card" key={index}>

            <h2>{stat.number}</h2>

            <p>{stat.label}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Statistics;