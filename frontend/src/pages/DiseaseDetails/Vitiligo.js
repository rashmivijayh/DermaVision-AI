import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Vitiligo = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Vitiligo</h1>
        <p className="disease-subtitle">An autoimmune condition causing loss of skin pigment, resulting in white patches across the body</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/ringworm2.jpg"
          alt="Vitiligo depigmented skin patches"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/ringworm.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Vitiligo is a chronic autoimmune skin disorder in which the immune system mistakenly attacks and destroys melanocytes — the skin cells responsible for producing the pigment melanin. This results in well-defined, milky-white (depigmented) patches that can appear anywhere on the body. Vitiligo affects approximately 1–2% of the global population and occurs equally across all skin types and ethnicities, though it is most visually prominent in people with darker skin tones.
        </p>
      </div>

      <div className="disease-section">
        <h2>Types of Vitiligo</h2>
        <ul>
          <li><strong>Generalized Vitiligo (Non-Segmental)</strong>: The most common form — symmetrical white patches on both sides of the body that tend to slowly enlarge over time.</li>
          <li><strong>Segmental Vitiligo</strong>: Affects only one segment or side of the body; often begins early in life and stabilizes after spreading for 1–2 years.</li>
          <li><strong>Focal Vitiligo</strong>: One or a few isolated white patches in a localized area without a distinct segmental distribution.</li>
          <li><strong>Acrofacial Vitiligo</strong>: Affects the face, lips, hands, and feet — particularly around natural body openings.</li>
          <li><strong>Universal Vitiligo</strong>: Rare, extreme form where depigmentation covers most or all of the body surface area.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Causes &amp; Risk Factors</h2>
        <ul>
          <li><strong>Autoimmune dysfunction</strong>: T-lymphocytes target and destroy melanocytes, triggering progressive depigmentation.</li>
          <li><strong>Genetic predisposition</strong>: A family history of vitiligo or other autoimmune diseases (thyroid disorders, Type 1 diabetes, rheumatoid arthritis) significantly raises risk.</li>
          <li><strong>Oxidative stress</strong>: Accumulation of reactive oxygen species (ROS) in melanocytes accelerates their destruction.</li>
          <li><strong>Skin trauma (Koebner phenomenon)</strong>: New patches can develop at sites of cuts, burns, or friction.</li>
          <li><strong>Psychological stress</strong>: Can trigger or accelerate existing vitiligo progression.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Symptoms</h2>
        <ul>
          <li>Flat, well-defined milky-white macules and patches on the skin</li>
          <li>Premature whitening of scalp hair, eyelashes, eyebrows, or beard (leukotrichia)</li>
          <li>Loss of pigment inside the mouth and on the inner lining of the nose (mucosal vitiligo)</li>
          <li>Color change in the retina of one or both eyes (rare)</li>
          <li>The patches themselves are not itchy or painful — but significant psychosocial impact is commonly reported</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>1. Medical Therapies to Restore Pigment:</h3>
        <ul>
          <li><strong>Topical Corticosteroids</strong>: First-line therapy; effective for small, localized patches in early-stage vitiligo.</li>
          <li><strong>Topical Calcineurin Inhibitors</strong>: Tacrolimus or pimecrolimus; preferred for the face and sensitive areas to avoid steroid side effects.</li>
          <li><strong>Ruxolitinib Cream (Opzelura)</strong>: FDA-approved JAK inhibitor specifically for non-segmental vitiligo; clinically proven to repigment patches.</li>
          <li><strong>Narrowband UVB (NB-UVB) Phototherapy</strong>: 2–3 sessions per week; the most effective and widely used treatment for widespread vitiligo, particularly effective at re-pigmenting face and trunk.</li>
          <li><strong>PUVA Therapy</strong>: Psoralen + UVA; used in selected cases but now largely replaced by NB-UVB due to lower side effect profile.</li>
        </ul>
        <h3>2. Surgical Options (for Stable Vitiligo):</h3>
        <ul>
          <li><strong>Split-thickness skin grafting</strong>: Transplanting melanocyte-containing skin from unaffected donor areas.</li>
          <li><strong>Melanocyte-Keratinocyte Transplantation (MKTP)</strong>: Precise microsurgical repigmentation technique for stable segmental vitiligo.</li>
        </ul>
        <h3>3. Cosmetic &amp; Supportive Care:</h3>
        <ul>
          <li>Broad-spectrum SPF 50+ sunscreen on all depigmented areas (lack of melanin = zero UV protection)</li>
          <li>Camouflage makeup and self-tanners for visible patches</li>
          <li>Psychological support, counseling, and vitiligo peer support groups</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          White patches on your skin? Use our AI QuickCheck to get insights, or book a dermatologist for a confirmed diagnosis and treatment plan.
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

export default Vitiligo;
