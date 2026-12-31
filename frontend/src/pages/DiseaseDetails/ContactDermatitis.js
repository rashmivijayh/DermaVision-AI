import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const ContactDermatitis = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Contact Dermatitis</h1>
        <p className="disease-subtitle">A red, itchy rash caused by direct skin contact with an allergen or irritant substance</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/athletesfoot2.jpg"
          alt="Contact dermatitis red rash on skin"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/athletesfoot.png"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Contact dermatitis is a localized inflammatory skin reaction triggered by skin contact with specific external substances. It is one of the most common occupational and everyday skin conditions, accounting for a significant proportion of dermatology consultations. There are two main types — irritant contact dermatitis (ICD) and allergic contact dermatitis (ACD) — each with distinct mechanisms, clinical presentations, and management strategies.
        </p>
      </div>

      <div className="disease-section">
        <h2>Types of Contact Dermatitis</h2>
        <ul>
          <li>
            <strong>Irritant Contact Dermatitis (ICD)</strong> — ~80% of all cases:
            <ul>
              <li>Caused by direct chemical damage to the skin barrier — no immune sensitization required</li>
              <li>Anyone exposed to sufficient irritant concentration can develop it</li>
              <li>Onset is rapid (often within hours of exposure)</li>
              <li>Common in healthcare workers (repeated handwashing), hairdressers, kitchen staff, and cleaners</li>
            </ul>
          </li>
          <li>
            <strong>Allergic Contact Dermatitis (ACD)</strong> — ~20% of cases:
            <ul>
              <li>Type IV delayed hypersensitivity (T-cell mediated immune reaction)</li>
              <li>Requires prior sensitization — first exposure causes sensitization, subsequent exposures trigger reactions</li>
              <li>Reaction appears 12–72 hours after re-exposure to the allergen</li>
              <li>Even tiny amounts of allergen can trigger a full reaction once sensitized</li>
            </ul>
          </li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Common Triggers</h2>
        <h3>Irritants (ICD):</h3>
        <ul>
          <li>Soaps, detergents, shampoos, and cleaning products</li>
          <li>Solvents, acids, alkalis, and industrial chemicals</li>
          <li>Prolonged water immersion ("wet work")</li>
          <li>Friction, abrasion, and low humidity</li>
        </ul>
        <h3>Allergens (ACD):</h3>
        <ul>
          <li><strong>Nickel</strong>: Most common contact allergen worldwide — jewelry, belt buckles, watch straps, jeans buttons</li>
          <li><strong>Fragrance mix</strong>: Present in perfumes, cosmetics, soaps, shampoos, and detergents</li>
          <li><strong>Rubber &amp; latex</strong>: Gloves, elastic waistbands, rubber footwear</li>
          <li><strong>Preservatives</strong>: Methylisothiazolinone, parabens — found in cosmetics, lotions, and wet wipes</li>
          <li><strong>Hair dye (p-Phenylenediamine)</strong>: Common cause of scalp and facial ACD</li>
          <li><strong>Plants</strong>: Poison ivy, poison oak, and mango sap (containing urushiol)</li>
          <li><strong>Chromate</strong>: Found in cement, leather products, and certain paints</li>
          <li><strong>Topical antibiotics</strong>: Neomycin and bacitracin are common sensitizers</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Symptoms</h2>
        <ul>
          <li>Redness (erythema), swelling, and warmth at the site of contact</li>
          <li>Intense itching (pruritus) — cardinal symptom</li>
          <li>Small blisters (vesicles) or large fluid-filled bullae in acute cases</li>
          <li>Weeping, oozing lesions that crust over</li>
          <li>Dry, scaly, cracked, and thickened (lichenified) skin in chronic cases</li>
          <li>Rash is typically sharply demarcated and corresponds to the area of contact</li>
          <li>Widespread distribution possible in airborne or systemic ACD</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Diagnosis</h2>
        <ul>
          <li><strong>Patch testing (Gold standard for ACD)</strong>: 36–48 standard allergens applied to the upper back under occlusive patches for 48 hours; read at 48 and 96 hours to identify specific sensitizers.</li>
          <li><strong>Repeat Open Application Test (ROAT)</strong>: Applied twice daily to a test site for 1–2 weeks for borderline patch test results.</li>
          <li>Detailed exposure history and occupational history are essential for diagnosis.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>1. Avoidance (Most Important):</h3>
        <ul>
          <li>Identify and completely eliminate the causative allergen or irritant</li>
          <li>Use protective gloves and clothing; choose nickel-free jewelry</li>
          <li>Switch to fragrance-free, hypoallergenic skincare products</li>
        </ul>
        <h3>2. Topical Therapies:</h3>
        <ul>
          <li><strong>Topical corticosteroids</strong>: Mid-to-high potency (betamethasone valerate, clobetasol) for acute flares; applied twice daily for 1–2 weeks</li>
          <li><strong>Topical calcineurin inhibitors</strong>: Tacrolimus or pimecrolimus for steroid-sparing maintenance, especially on the face and eyelids</li>
          <li><strong>Barrier creams and emollients</strong>: Applied pre- and post-exposure in occupational settings to protect skin integrity</li>
        </ul>
        <h3>3. Systemic Therapies (Severe/Widespread Cases):</h3>
        <ul>
          <li><strong>Oral corticosteroids</strong>: Prednisolone — tapering course for severe, widespread ACD (e.g., poison ivy)</li>
          <li><strong>Oral antihistamines</strong>: Primarily for itch relief and sleep; do not affect the underlying reaction</li>
          <li><strong>Dupilumab</strong>: Biologic agent showing promising results in severe, chronic ACD unresponsive to conventional therapy</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Have a suspicious rash after touching something? Use our AI scanner or consult a dermatologist to identify the trigger and get the right treatment.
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

export default ContactDermatitis;
