import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Scabies = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Scabies</h1>
        <p className="disease-subtitle">A highly contagious, intensely itchy parasitic skin infestation caused by microscopic mites</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/impetigo2.jpg" 
          alt="Scabies burrows and rash" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/impetigo.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Scabies is an itchy skin condition caused by a microscopic burrowing mite known as <em>Sarcoptes scabiei var. hominis</em>. The female mite burrows into the upper layer of human skin where it lives and deposits eggs. The presence of the mites, their eggs, and waste triggers an intense allergic immune reaction.
        </p>
      </div>

      <div className="disease-section">
        <h2>How is Scabies Transmitted?</h2>
        <p>Scabies spreads easily and rapidly in crowded environments:</p>
        <ul>
          <li><strong>Direct skin-to-skin contact</strong>: Prolonged physical contact (holding hands, sleeping in the same bed, sexual contact).</li>
          <li><strong>Contaminated items</strong>: Shared clothing, towels, bedding, or upholstery (though less common than direct contact).</li>
          <li><strong>Household spread</strong>: Because symptoms take 2 to 6 weeks to appear in newly infected individuals, entire households often require simultaneous treatment.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Hallmark Symptoms</h2>
        <ul>
          <li><strong>Severe, unrelenting pruritus (itching)</strong>: Typically far worse at night or after a warm bath.</li>
          <li><strong>Burrow tracks</strong>: Tiny, thin, grayish-white or flesh-colored wavy lines on the skin surface.</li>
          <li><strong>Pimples and blisters</strong>: Small red papules and tiny fluid blisters.</li>
          <li><strong>Favorite locations</strong>: Webbing between fingers, inner wrists, elbows, armpits, belt line, buttocks, and genital region.</li>
          <li><strong>Crusted (Norwegian) Scabies</strong>: A severe form occurring in immunocompromised individuals, involving millions of mites and thick crusts.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment & Eradication Protocol</h2>
        <h3>1. Scabicidal Medications:</h3>
        <ul>
          <li><strong>Permethrin 5% Cream</strong>: The gold standard topical prescription treatment. Applied from neck to soles of the feet, left on for 8 to 14 hours, then washed off. A second application 7 days later is often recommended.</li>
          <li><strong>Oral Ivermectin</strong>: An oral anti-parasitic tablet used for crusted scabies, large institutional outbreaks, or when topical treatments fail.</li>
        </ul>

        <h3>2. Household & Environmental Decontamination:</h3>
        <ul>
          <li>All household members and close physical contacts must be treated at the same time, even if asymptomatic.</li>
          <li>Wash all clothes, towels, and bed linens used in the prior 4 days in hot water (at least 60°C) and machine dry on high heat.</li>
          <li>Items that cannot be washed should be sealed in an airtight plastic bag for at least 72 hours (scabies mites cannot survive away from human skin for more than 48–72 hours).</li>
        </ul>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Scabies;
