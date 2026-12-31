import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Eczema = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Eczema (Atopic Dermatitis)</h1>
        <p className="disease-subtitle">A chronic inflammatory skin condition characterized by dry, red, and intensely itchy skin</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/cellulitis2.jpg" 
          alt="Eczema on flexural skin" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/cellulitis.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Atopic dermatitis, commonly referred to as eczema, is a non-contagious chronic inflammatory skin condition that affects millions of children and adults worldwide. It causes the skin barrier to become impaired, leading to moisture loss and increased vulnerability to irritants, allergens, and secondary bacterial infections.
        </p>
      </div>

      <div className="disease-section">
        <h2>Who gets Eczema?</h2>
        <p>Eczema frequently develops in early childhood, often before age 5, but can persist into or first appear during adulthood. Risk factors include:</p>
        <ul>
          <li><strong>Personal or family history of atopic diseases</strong>: Asthma, allergic rhinitis (hay fever), or food allergies.</li>
          <li><strong>Genetic mutations</strong>: Deficiencies in the <em>filaggrin</em> gene, which is essential for epidermal skin barrier integrity.</li>
          <li><strong>Environmental factors</strong>: Cold, dry weather, low humidity, airborne pollens, and pet dander.</li>
          <li><strong>Chemical irritants</strong>: Harsh soaps, detergents, fragrances, and abrasive fabrics like wool.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Causes & Triggers</h2>
        <p>While the exact root cause involves a combination of immune system overactivity and skin barrier dysfunction, common flare triggers include:</p>
        <ul>
          <li>Frequent hot showers and harsh soaps that strip natural skin lipids</li>
          <li>Psychological stress and lack of sleep</li>
          <li>Sudden changes in temperature and excessive sweating</li>
          <li>Dust mites, mold spores, and animal dander</li>
          <li>Secondary colonization by <em>Staphylococcus aureus</em> bacteria</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features & Symptoms</h2>
        <ul>
          <li><strong>Severe, persistent pruritus (itching)</strong>, typically worsening at night, which can disrupt sleep</li>
          <li>Dry, sensitive, red to brownish-gray patches of skin</li>
          <li>Small, raised bumps that may leak clear fluid and crust over when scratched</li>
          <li>Thickened, cracked, leathery skin (lichenification) from chronic rubbing and scratching</li>
          <li>Common distribution: Skin creases of the elbows and knees, neck, wrists, ankles, and face</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment & Long-Term Management</h2>
        <h3>1. Daily Skin Barrier Repair:</h3>
        <ul>
          <li>Apply thick, fragrance-free emollient creams or ointments (ceramides, petrolatum) within 3 minutes after bathing.</li>
          <li>Take brief, lukewarm baths or showers using mild, soap-free cleansers.</li>
        </ul>

        <h3>2. Medical & Prescription Therapies:</h3>
        <ul>
          <li><strong>Topical Corticosteroids (TCS)</strong>: Applied during active flare-ups to reduce acute inflammation.</li>
          <li><strong>Topical Calcineurin Inhibitors (TCIs)</strong>: Tacrolimus or Pimecrolimus, ideal for sensitive areas like the eyelids and face.</li>
          <li><strong>Phototherapy (Narrowband UVB)</strong>: Helpful for widespread, chronic, treatment-resistant eczema.</li>
          <li><strong>Systemic Biologics</strong>: Dupilumab or JAK inhibitors for moderate-to-severe refractory atopic dermatitis under dermatological supervision.</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Unsure if your skin rash is Eczema, Ringworm, or Cellulitis? Upload a photo to our AI QuickCheck scanner or consult a verified dermatologist.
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

export default Eczema;
