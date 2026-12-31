import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const TineaVersicolor = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Tinea Versicolor (Pityriasis Versicolor)</h1>
        <p className="disease-subtitle">A common fungal skin condition causing discolored, scaly patches on the chest, back, and arms</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/ringworm1.jpg" 
          alt="Tinea versicolor discolored patches" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/ringworm.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Tinea versicolor (also known as pityriasis versicolor) is a superficial fungal infection of the skin. It occurs when a microscopic yeast known as <em>Malassezia globosa</em> or <em>Malassezia furfur</em>—which naturally lives in small amounts on the skin surface—multiplies out of control, interfering with normal skin pigmentation.
        </p>
      </div>

      <div className="disease-section">
        <h2>Causes & Risk Factors</h2>
        <p>Tinea versicolor is non-contagious. Common factors that trigger yeast overgrowth include:</p>
        <ul>
          <li>Hot, humid tropical weather</li>
          <li>Excessive sweating (hyperhidrosis)</li>
          <li>Oily skin (the yeast feeds on skin oils/lipids)</li>
          <li>Weakened immune system or nutritional deficiencies</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Signs & Symptoms</h2>
        <ul>
          <li><strong>Discolored patches</strong>: May be lighter (hypopigmented) or darker (hyperpigmented), ranging from white, pink, fawn, tan, or brown.</li>
          <li>Fine, dry scaling that becomes more apparent when the skin is gently scraped or stretched.</li>
          <li>Sun exposure often makes the patches more noticeable because the yeast produces azelaic acid, which prevents the affected skin from tanning.</li>
          <li>Mild, occasional itching that worsens when warm or sweaty.</li>
          <li>Common distribution: Upper chest, upper back, shoulders, neck, and upper arms.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment & Care</h2>
        <h3>1. Topical Antifungals:</h3>
        <ul>
          <li><strong>Ketoconazole 2% Shampoo / Lotion</strong>: Lather onto damp skin on the affected areas, leave on for 5 to 10 minutes, and rinse thoroughly. Use 2–3 times a week for 2 to 4 weeks.</li>
          <li><strong>Selenium Sulfide 2.5% Lotion</strong> or <strong>Zinc Pyrithione Cleanser</strong>.</li>
          <li><strong>Terbinafine or Clotrimazole 1% Cream</strong> for localized, small patches.</li>
        </ul>

        <h3>2. Oral Antifungals (for widespread or recurrent cases):</h3>
        <ul>
          <li>Prescription oral Fluconazole or Itraconazole capsules under medical guidance.</li>
        </ul>

        <h3>3. Important Patient Expectation:</h3>
        <ul>
          <li>Even after the yeast is successfully eradicated, skin color changes (hypopigmentation) may take several weeks to months to blend evenly with surrounding skin.</li>
        </ul>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default TineaVersicolor;
