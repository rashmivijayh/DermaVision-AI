import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const SeborrheicDermatitis = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Seborrheic Dermatitis</h1>
        <p className="disease-subtitle">A common chronic skin condition causing scaly patches, redness, and dandruff on oily areas of the skin</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/athletesfoot1.jpg"
          alt="Seborrheic dermatitis on scalp"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/athletesfoot.png"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Seborrheic dermatitis is a chronic, relapsing-remitting inflammatory skin disorder primarily affecting sebaceous (oil-producing) gland-rich areas of the body — particularly the scalp, face, and upper trunk. On the scalp, it manifests as dandruff (pityriasis capitis). It is not contagious and not related to poor hygiene. Malassezia yeast (a commensal skin fungus) plays a key role in its pathogenesis by triggering immune-mediated inflammation in susceptible individuals.
        </p>
      </div>

      <div className="disease-section">
        <h2>Affected Sites</h2>
        <ul>
          <li><strong>Scalp</strong>: Flaky dandruff, yellow-white greasy scales, itching — the most common site</li>
          <li><strong>Face</strong>: Affecting eyebrows, nasal creases (nasolabial folds), and the skin around the nose and between the brows</li>
          <li><strong>Ears</strong>: Behind the ears, in the ear canal, and on the outer ear (otitis externa pattern)</li>
          <li><strong>Chest and back</strong>: Patchy red, scaly plaques in the mid-sternal and interscapular regions</li>
          <li><strong>Infants</strong>: "Cradle cap" — thick, crusted yellow-brown scale on the scalp; also affects the diaper area</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Causes &amp; Risk Factors</h2>
        <ul>
          <li><strong>Malassezia yeast overgrowth</strong>: Lipid-dependent fungi on the skin surface metabolize sebum into irritating free fatty acids that provoke inflammation.</li>
          <li><strong>Immune system dysregulation</strong>: Seborrheic dermatitis is significantly more severe and widespread in immunocompromised individuals (HIV/AIDS, organ transplant recipients).</li>
          <li><strong>Neurological conditions</strong>: Higher incidence in Parkinson's disease, epilepsy, and after facial nerve palsy — likely related to sebum accumulation from reduced facial movement.</li>
          <li><strong>Hormonal factors</strong>: Androgen-stimulated sebum production explains its peak in infancy and again during puberty/adulthood.</li>
          <li><strong>Stress and fatigue</strong>: Well-documented triggers for flare-ups.</li>
          <li><strong>Cold, dry weather</strong>: Seasonal worsening common in winter months.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Symptoms</h2>
        <ul>
          <li>Greasy, yellowish-white or white flaky scales on affected skin</li>
          <li>Underlying red, inflamed skin (erythema) beneath the scales</li>
          <li>Mild-to-moderate itching; rarely intense</li>
          <li>Chronic, waxing-and-waning pattern with flares and remissions</li>
          <li>In infants: cradle cap is usually non-itchy and resolves spontaneously by 12 months</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>1. Scalp Treatment (Medicated Shampoos):</h3>
        <ul>
          <li><strong>Ketoconazole 2% shampoo</strong>: Antifungal; twice weekly initially, then maintenance once weekly.</li>
          <li><strong>Zinc pyrithione shampoo</strong>: Reduces Malassezia colonization; available OTC.</li>
          <li><strong>Selenium sulfide 2.5% shampoo</strong>: Highly effective for scalp seborrheic dermatitis and tinea versicolor.</li>
          <li><strong>Coal tar shampoo</strong>: Reduces scaling and inflammation; particularly useful for resistant cases.</li>
          <li><strong>Ciclopirox olamine shampoo</strong>: Broad-spectrum antifungal; prescription strength.</li>
        </ul>
        <h3>2. Facial &amp; Body Treatment:</h3>
        <ul>
          <li><strong>Topical ketoconazole cream</strong>: Applied to affected facial skin twice daily until clear.</li>
          <li><strong>Low-potency topical steroids</strong>: Hydrocortisone 1% for acute flares to reduce redness quickly; short-term use only.</li>
          <li><strong>Topical calcineurin inhibitors</strong>: Pimecrolimus cream for long-term steroid-sparing treatment on the face.</li>
        </ul>
        <h3>3. Lifestyle Measures:</h3>
        <ul>
          <li>Gentle, non-comedogenic, fragrance-free skincare products</li>
          <li>Manage stress and maintain a regular sleep schedule</li>
          <li>Avoid picking or scratching scaly areas to prevent secondary infection</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Struggling with persistent dandruff or facial redness? Use our AI scanner or book a dermatologist to find the right treatment plan.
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

export default SeborrheicDermatitis;
