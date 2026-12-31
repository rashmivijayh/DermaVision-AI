import React from "react";
import "./HowItWorks.css";
import {
  FaCamera,
  FaRobot,
  FaFileAlt
} from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaCamera />,
    title: "Upload Image",
    description:
      "Choose a clear image of the affected skin area and upload it securely."
  },
  {
    number: "02",
    icon: <FaRobot />,
    title: "AI Analysis",
    description:
      "Our CNN-based AI model analyzes the image and identifies possible skin diseases."
  },
  {
    number: "03",
    icon: <FaFileAlt />,
    title: "View Results",
    description:
      "Receive the predicted disease, confidence score and recommendations instantly."
  }
];

const HowItWorks = () => {
  return (
    <section className="how-section" data-aos="fade-up">

      <div className="section-title">

        <span>Simple Process</span>

        <h2>
          How <span>DermaVision AI</span> Works
        </h2>

        <p>
          Detect skin diseases in just three easy steps using Artificial
          Intelligence.
        </p>

      </div>

      <div className="steps-container">

        {steps.map((step, index) => (

          <div className="step-card" key={index}>

            <div className="step-number">
              {step.number}
            </div>

            <div className="step-icon">
              {step.icon}
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default HowItWorks;