import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Rosacea = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Rosacea</h1>
        <p className="disease-subtitle">A chronic facial skin condition causing redness, visible blood vessels, and acne-like bumps</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/cellulitis1.jpg"
          alt="Rosacea facial redness"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/cellulitis.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Rosacea is a common, chronic inflammatory skin disorder that primarily affects the central face — the cheeks, nose, chin, and forehead. It is characterized by episodes of flushing, persistent redness (erythema), visible blood vessels (telangiectasia), and sometimes acne-like papules and pustules. Although it cannot be cured, it can be effectively managed.
        </p>
      </div>

      <div className="disease-section">
        <h2>Who Gets Rosacea?</h2>
        <p>Rosacea most commonly affects adults aged 30–60, particularly:</p>
        <ul>
          <li><strong>Fair-skinned individuals</strong>: Those of Celtic or Northern European descent are at highest risk.</li>
          <li><strong>Women</strong>: More commonly diagnosed in women, but men tend to develop more severe forms (rhinophyma).</li>
          <li><strong>Family history</strong>: A genetic predisposition is a significant risk factor.</li>
          <li><strong>Individuals with Demodex mite overgrowth</strong>: Microscopic skin mites that may trigger an immune response.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Causes &amp; Triggers</h2>
        <p>The exact cause is multifactorial — involving vascular, immune, and microbial components. Common flare triggers include:</p>
        <ul>
          <li>Sun exposure and UV radiation (most common trigger)</li>
          <li>Hot beverages, spicy foods, and alcohol</li>
          <li>Emotional stress, anxiety, and extreme weather changes</li>
          <li>Vigorous exercise and hot baths/saunas</li>
          <li>Certain skincare products, cosmetics, and medications (e.g., topical steroids)</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Subtypes</h2>
        <ul>
          <li><strong>Erythematotelangiectatic Rosacea (ETR)</strong>: Facial redness, flushing, and visible small blood vessels on cheeks and nose.</li>
          <li><strong>Papulopustular Rosacea</strong>: Chronic redness with acne-like breakouts (mistakenly confused with acne vulgaris).</li>
          <li><strong>Phymatous Rosacea</strong>: Skin thickening and tissue overgrowth, most pronounced on the nose (rhinophyma — bulbous red nose).</li>
          <li><strong>Ocular Rosacea</strong>: Red, irritated, watery eyes, eyelid inflammation (blepharitis), and sensitivity to light.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>1. Topical Treatments:</h3>
        <ul>
          <li><strong>Metronidazole gel/cream</strong>: Reduces inflammation and pustules; first-line topical therapy.</li>
          <li><strong>Azelaic acid</strong>: Targets papulopustular rosacea and post-inflammatory discoloration.</li>
          <li><strong>Ivermectin cream (Soolantra)</strong>: Targets Demodex mite-associated rosacea.</li>
          <li><strong>Brimonidine or Oxymetazoline</strong>: Topical vasoconstrictors that reduce facial redness rapidly.</li>
        </ul>
        <h3>2. Procedural &amp; Systemic Therapies:</h3>
        <ul>
          <li><strong>Oral Doxycycline (sub-antimicrobial dose)</strong>: Anti-inflammatory for moderate-to-severe papulopustular rosacea.</li>
          <li><strong>Laser &amp; IPL therapy</strong>: Pulsed dye laser (PDL) or intense pulsed light (IPL) to reduce telangiectasia and background redness.</li>
          <li><strong>Broad-spectrum SPF 30+ sunscreen</strong>: Daily non-negotiable for all rosacea patients.</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Not sure if your facial redness is Rosacea, Acne, or Lupus? Use our AI scanner or consult a dermatologist for a precise diagnosis.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/QuickCheck" className="back-button" style={{ background: '#176b53' }}>Scan with QuickCheck</Link>
          <Link to="/AppointmentPage" className="back-button" style={{ background: '#2563eb' }}>Book Dermatologist</Link>
        </div>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Rosacea;
