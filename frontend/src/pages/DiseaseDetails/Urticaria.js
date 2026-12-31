import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Urticaria = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Hives (Urticaria)</h1>
        <p className="disease-subtitle">A common allergic skin reaction causing raised, red, intensely itchy welts that appear and disappear rapidly</p>
      </div>

      <div className="disease-image-container">
        <img
          src="/images/impetigo3.jpg"
          alt="Urticaria hives welts on skin"
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/impetigo.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Urticaria, commonly called hives, is a skin condition characterized by the sudden appearance of raised, red or skin-colored wheals (welts) that are intensely pruritic (itchy). Each individual wheal typically resolves within 24 hours, but new ones can continue to appear. When hives persist for more than 6 weeks, the condition is classified as chronic spontaneous urticaria (CSU). In severe cases, it can be associated with angioedema — deep tissue swelling of the lips, eyelids, throat, or tongue, which may require emergency care.
        </p>
      </div>

      <div className="disease-section">
        <h2>Types of Urticaria</h2>
        <ul>
          <li><strong>Acute Urticaria</strong>: Lasts less than 6 weeks; most commonly triggered by allergic reactions to foods, medications, or infections.</li>
          <li><strong>Chronic Spontaneous Urticaria (CSU)</strong>: Persists beyond 6 weeks with no identifiable external trigger; often autoimmune in origin.</li>
          <li><strong>Dermatographism (Pressure Urticaria)</strong>: Hives appear in lines following light scratching or pressure on skin.</li>
          <li><strong>Cold Urticaria</strong>: Triggered by cold temperatures, cold water, or cold foods; can cause systemic reactions.</li>
          <li><strong>Cholinergic Urticaria</strong>: Triggered by increased body temperature — exercise, hot showers, or emotional stress.</li>
          <li><strong>Solar Urticaria</strong>: Rare form triggered by sun exposure within minutes.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Common Triggers</h2>
        <ul>
          <li><strong>Foods</strong>: Shellfish, nuts, eggs, dairy, strawberries, food additives (tartrazine), and fermented foods</li>
          <li><strong>Medications</strong>: Penicillin, NSAIDs (aspirin, ibuprofen), ACE inhibitors, contrast dyes</li>
          <li><strong>Infections</strong>: Viral infections (rhinovirus, hepatitis), bacterial infections (H. pylori, strep throat), and parasites</li>
          <li><strong>Insect stings</strong>: Bee, wasp, or fire ant venom</li>
          <li><strong>Contact allergens</strong>: Latex, plants, animal saliva, and fragrances</li>
          <li><strong>Autoimmune</strong>: IgG autoantibodies against IgE receptors (major cause of CSU)</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features &amp; Symptoms</h2>
        <ul>
          <li>Raised, pale or reddish welts (wheals) that vary in size from a few millimeters to several centimeters</li>
          <li>Intense itching — often described as burning or stinging</li>
          <li>Wheals that blanch (turn white) when pressed</li>
          <li>Individual lesions resolve within 1–24 hours but new crops continue to appear</li>
          <li>Angioedema in 40–50% of chronic urticaria cases: sudden, painful, non-itchy swelling of the lips, eyelids, tongue, or throat</li>
          <li>Associated symptoms: Anaphylaxis (rare but serious) — wheezing, throat tightness, dizziness, drop in blood pressure</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment &amp; Management</h2>
        <h3>1. First-Line Antihistamines:</h3>
        <ul>
          <li><strong>Non-sedating H1 antihistamines</strong>: Cetirizine, Loratadine, Fexofenadine — taken daily, up-dosing up to 4× standard dose in chronic urticaria.</li>
          <li><strong>Sedating antihistamines</strong>: Chlorpheniramine — useful at night for severe itch disrupting sleep.</li>
        </ul>
        <h3>2. Second-Line &amp; Biologic Therapy:</h3>
        <ul>
          <li><strong>Omalizumab (Xolair)</strong>: Anti-IgE biologic injection; FDA-approved for antihistamine-refractory chronic spontaneous urticaria; highly effective.</li>
          <li><strong>Short-course oral corticosteroids</strong>: Prednisolone — for acute severe urticaria flares (not for long-term use).</li>
          <li><strong>Cyclosporine</strong>: Immunosuppressant used in refractory CSU unresponsive to antihistamines and omalizumab.</li>
        </ul>
        <h3>3. Emergency Management:</h3>
        <ul>
          <li><strong>Epinephrine (adrenaline) auto-injector (EpiPen)</strong>: Essential for patients with a history of anaphylaxis associated with urticaria.</li>
          <li>Seek immediate emergency care if throat swelling, breathing difficulty, or dizziness occurs.</li>
        </ul>
      </div>

      <div className="disease-section" style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h3 style={{ color: '#166534', margin: '0 0 8px' }}>💡 Quick Action: Assess Your Symptoms</h3>
        <p style={{ margin: '0 0 12px', color: '#334155', fontSize: '0.95rem' }}>
          Experiencing sudden itchy welts or hives? Use our AI scanner or consult a dermatologist to identify triggers and get a personalized treatment plan.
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

export default Urticaria;
