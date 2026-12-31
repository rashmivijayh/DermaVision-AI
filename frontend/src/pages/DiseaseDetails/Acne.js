import React from "react";
import "./DiseaseDetails.css";

const Acne = () => {
  return (
    <div className="disease-page">

      <div className="disease-banner">
        <h1>🦠 Acne</h1>
        <p>
          Learn about acne, its causes, symptoms, prevention,
          and available treatment options.
        </p>
      </div>

      <div className="disease-details-content">

        <img
  src="/images/acne.jpg"
  alt="Acne"
  className="disease-image"
/>
        <div className="disease-info">

          <section>
            <h2>Overview</h2>

            <p>
              Acne is one of the most common skin conditions.
              It occurs when hair follicles become clogged with
              oil, dead skin cells, and bacteria, causing pimples,
              blackheads, and whiteheads.
            </p>
          </section>

          <section>
            <h2>Symptoms</h2>

            <ul>
              <li>Blackheads</li>
              <li>Whiteheads</li>
              <li>Pimples</li>
              <li>Red inflamed bumps</li>
              <li>Painful cysts</li>
            </ul>
          </section>

          <section>
            <h2>Causes</h2>

            <ul>
              <li>Excess oil production</li>
              <li>Hormonal changes</li>
              <li>Bacteria</li>
              <li>Blocked pores</li>
              <li>Genetics</li>
            </ul>
          </section>

          <section>
            <h2>Treatment</h2>

            <ul>
              <li>Salicylic acid products</li>
              <li>Benzoyl peroxide</li>
              <li>Retinoid creams</li>
              <li>Antibiotics (if prescribed)</li>
              <li>Dermatologist consultation</li>
            </ul>
          </section>

          <section>
            <h2>Prevention</h2>

            <ul>
              <li>Wash face twice daily</li>
              <li>Avoid touching pimples</li>
              <li>Use non-comedogenic products</li>
              <li>Stay hydrated</li>
              <li>Maintain a healthy diet</li>
            </ul>
          </section>

        </div>

      </div>

    </div>
  );
};

export default Acne;