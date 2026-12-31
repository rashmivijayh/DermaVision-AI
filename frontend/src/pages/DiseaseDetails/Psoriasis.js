import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Psoriasis = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Psoriasis (Psoriasis Vulgaris)</h1>
        <p className="disease-subtitle">An autoimmune condition that accelerates the lifecycle of skin cells, causing thick, silvery-scaled plaques</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/cellulitis1.jpg" 
          alt="Psoriasis plaques" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/cellulitis.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Psoriasis is a chronic, non-contagious immune-mediated disease. In healthy skin, skin cells develop deep within the epidermis and rise to the surface over roughly a month. In psoriasis, systemic immune dysregulation causes this process to speed up to just 3 to 5 days, resulting in an accumulation of live cells that form raised, red plaques capped with silvery scales.
        </p>
      </div>

      <div className="disease-section">
        <h2>Clinical Types of Psoriasis</h2>
        <ul>
          <li><strong>Plaque Psoriasis</strong>: The most common type (80–90% of cases), characterized by raised, inflamed lesions covered with silvery-white scales.</li>
          <li><strong>Guttate Psoriasis</strong>: Small, teardrop-shaped spots, frequently triggered by streptococcal throat infections in children and young adults.</li>
          <li><strong>Inverse Psoriasis</strong>: Smooth, shiny, red lesions in skin folds (armpits, groin, under breasts), worsened by friction and perspiration.</li>
          <li><strong>Pustular Psoriasis</strong>: White pustules surrounded by red skin, typically on hands or feet.</li>
          <li><strong>Psoriatic Arthritis</strong>: Joint pain, stiffness, and swelling affecting up to 30% of individuals with psoriasis.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Causes & Risk Factors</h2>
        <p>Psoriasis has a strong genetic component paired with environmental and immune triggers:</p>
        <ul>
          <li><strong>T-cell overactivity</strong>: The immune system mistakenly attacks healthy skin tissue, releasing cytokines like TNF-alpha, IL-17, and IL-23.</li>
          <li><strong>Koebner phenomenon</strong>: Psoriasis developing at sites of skin injury, scratches, cuts, or sunburn.</li>
          <li><strong>Infections</strong>: Especially streptococcal pharyngitis (strep throat).</li>
          <li><strong>Lifestyle triggers</strong>: Cold, dry weather, heavy alcohol consumption, smoking, and severe stress.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Signs & Symptoms</h2>
        <ul>
          <li>Well-demarcated red patches of skin covered with thick, silvery scales</li>
          <li>Dry, cracked skin that may bleed when stretched or scratched</li>
          <li>Auspitz sign (small pinpoint bleeding points when scales are scraped away)</li>
          <li>Itching, burning, or soreness around the affected plaques</li>
          <li>Pitted, discolored, or crumbling fingernails and toenails</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Modern Treatment Options</h2>
        <h3>1. Topical Therapies:</h3>
        <ul>
          <li>High-potency topical corticosteroids for active plaque reduction</li>
          <li>Vitamin D analogues (Calcipotriol) combined with topical steroids</li>
          <li>Coal tar preparations and salicylic acid to descale thick plaques</li>
        </ul>

        <h3>2. Phototherapy:</h3>
        <ul>
          <li>Narrowband UVB phototherapy or excimer laser targeting localized stubborn plaques.</li>
        </ul>

        <h3>3. Systemic & Biologic Medications:</h3>
        <ul>
          <li>Oral disease-modifying agents: Methotrexate, Cyclosporine, Apremilast.</li>
          <li>Advanced Biologic Injections: Targeting IL-17, IL-23, or TNF-alpha, offering near-complete skin clearance for moderate-to-severe cases.</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Consult a Dermatologist</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Psoriasis requires ongoing professional dermatological management to prevent joint complications and achieve lasting clear skin.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/AppointmentPage" className="back-button" style={{ background: '#2563eb' }}>Book Specialist Consultation</Link>
          <Link to="/QuickCheck" className="back-button" style={{ background: '#176b53' }}>Scan with QuickCheck</Link>
        </div>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Psoriasis;
