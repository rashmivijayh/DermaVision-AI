import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Chickenpox = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Chickenpox (Varicella)</h1>
        <p className="disease-subtitle">A highly contagious viral infection causing an itchy, blister-like rash that spreads over the entire body</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/impetigo2.jpg"
          alt="Chickenpox vesicular rash"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/impetigo.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Chickenpox (varicella) is a highly contagious infectious disease caused by the <em>Varicella-Zoster Virus (VZV)</em>, a member of the herpesvirus family. It is primarily a childhood disease but can affect adults and is significantly more severe in immunocompromised individuals, pregnant women, and newborns. After the primary infection resolves, VZV remains dormant in the dorsal root ganglia and can reactivate decades later as shingles (herpes zoster). Global vaccination with the varicella vaccine has dramatically reduced its incidence.
        </p>
      </div>

      <div className="disease-section">
        <h2>How Does It Spread?</h2>
        <p>Chickenpox is one of the most contagious infectious diseases known, with an attack rate of up to 90% in susceptible household contacts:</p>
        <ul>
          <li><strong>Respiratory droplets</strong>: Infectious viral particles spread through coughing, sneezing, and talking — primary mode of transmission.</li>
          <li><strong>Direct contact with vesicles</strong>: Touching the fluid inside chickenpox blisters spreads the virus directly.</li>
          <li><strong>Airborne transmission</strong>: VZV can remain suspended in the air and spread across rooms or floors within a building.</li>
          <li><strong>Contagious period</strong>: From 1–2 days before the rash appears until all blisters have crusted over (typically 5–7 days after rash onset).</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Symptoms</h2>
        <h3>Prodromal Phase (1–2 days before rash):</h3>
        <ul>
          <li>Fever (38–39°C), malaise, and loss of appetite</li>
          <li>Headache and mild abdominal pain</li>
        </ul>
        <h3>Exanthem Phase (Rash Stages):</h3>
        <ul>
          <li><strong>Macules</strong>: Flat, pink-red spots appearing first on the trunk, face, and scalp</li>
          <li><strong>Papules</strong>: Raised bumps develop within hours</li>
          <li><strong>Vesicles</strong>: "Dewdrop on a rose petal" — clear fluid-filled blisters with a red base; intensely itchy</li>
          <li><strong>Pustules</strong>: Blisters cloud over as they fill with pus</li>
          <li><strong>Crusts/Scabs</strong>: Blisters dry and crust over; no longer infectious at this stage</li>
          <li>Multiple crops of lesions appear in waves — all stages present simultaneously is characteristic of chickenpox</li>
          <li>Lesions can occur on mucous membranes (inside mouth, throat, genital area, and eyes)</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Complications</h2>
        <ul>
          <li><strong>Secondary bacterial infection</strong>: <em>Staphylococcal</em> or <em>Streptococcal</em> superinfection of blisters — most common complication</li>
          <li><strong>Varicella pneumonia</strong>: Particularly dangerous in adults, immunocompromised patients, and pregnant women</li>
          <li><strong>Encephalitis and cerebellar ataxia</strong>: Rare neurological complication causing inflammation of the brain</li>
          <li><strong>Reye's syndrome</strong>: Rare but potentially fatal condition associated with aspirin use during varicella — aspirin is strictly contraindicated</li>
          <li><strong>Scarring</strong>: Picking at scabs significantly increases risk of permanent pitted scars</li>
          <li><strong>Congenital varicella syndrome</strong>: VZV infection in the first 20 weeks of pregnancy can cause limb defects, eye damage, and neurological abnormalities in the fetus</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>Symptomatic Treatment (Healthy Children):</h3>
        <ul>
          <li><strong>Antihistamines</strong>: Oral diphenhydramine or cetirizine to relieve itching and aid sleep</li>
          <li><strong>Calamine lotion</strong>: Topical application to soothe itching and dry out vesicles</li>
          <li><strong>Colloidal oatmeal baths</strong>: Reduces skin inflammation and provides itch relief</li>
          <li><strong>Paracetamol (Acetaminophen)</strong>: For fever and discomfort — <strong>never aspirin in children with varicella</strong></li>
          <li>Trim fingernails short to prevent scratching-induced secondary bacterial infections</li>
        </ul>
        <h3>Antiviral Treatment (High-Risk Groups):</h3>
        <ul>
          <li><strong>Acyclovir (oral or IV)</strong>: Started within 24 hours of rash onset; recommended for adolescents, adults, pregnant women, and immunocompromised patients</li>
          <li><strong>Valacyclovir</strong>: Better oral bioavailability; used in adolescents and adults</li>
          <li><strong>Varicella-Zoster Immune Globulin (VZIG)</strong>: Post-exposure prophylaxis for high-risk susceptible individuals within 72–96 hours of exposure</li>
        </ul>
        <h3>Prevention:</h3>
        <ul>
          <li><strong>Varicella vaccine (Varivax)</strong>: 2-dose series; 97% effective at preventing severe disease; recommended for all healthy children</li>
          <li>Isolation of infected individuals until all lesions have crusted over</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Spotted a blister-like rash? Use our AI scanner for a preliminary check, then consult a doctor — especially for children, pregnant women, or immunocompromised individuals.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/QuickCheck" className="back-button" style={{ background: '#176b53' }}>Scan with QuickCheck</Link>
          <Link to="/AppointmentPage" className="back-button" style={{ background: '#2563eb' }}>Book a Doctor</Link>
        </div>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Chickenpox;
