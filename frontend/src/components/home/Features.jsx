import React from "react";
import "./Features.css";
import {
  FaBrain,
  FaShieldAlt,
  FaClock,
  FaChartLine,
  FaCloudUploadAlt,
  FaUserMd,
  FaStarAndCrescent
} from "react-icons/fa";

const features = [
  {
    icon: <FaBrain />,
    title: "AI Powered Detection",
    description:
      "Advanced CNN models analyze skin images with high accuracy."
  },
  {
    icon: <FaClock />,
    title: "Instant Results",
    description:
      "Receive predictions within seconds after uploading an image."
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure & Private",
    description:
      "Your medical images remain protected and confidential."
  },
  {
    icon: <FaChartLine />,
    title: "High Accuracy",
    description:
      "Deep learning models trained on thousands of dermatology images."
  },
  {
    icon: <FaCloudUploadAlt />,
    title: "Easy Upload",
    description:
      "Simply upload an image from your device for analysis."
  },
  {
    icon: <FaUserMd />,
    title: "Doctor Support",
    description:
      "Consult dermatologists after receiving AI predictions."
  }
];

const Features = () => {
  return (
    <section className="features-section" data-aos="fade-up">

      <div className="features-heading">

        <span className="section-badge">
          <FaStarAndCrescent></FaStarAndCrescent> Why Choose Us
        </span>

        <h2>
          Powerful Features Built for
          <span> Intelligent Skin Diagnosis</span>
        </h2>

        <p>
          DermaVision AI combines Artificial Intelligence,
          medical knowledge and user-friendly technology to
          provide fast, accurate and secure skin disease analysis.
        </p>

      </div>

      <div className="features-grid">

        {features.map((feature, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Features;