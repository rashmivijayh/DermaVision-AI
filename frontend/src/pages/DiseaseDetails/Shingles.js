import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Shingles = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Shingles (Herpes Zoster)</h1>
        <p className="disease-subtitle">A viral infection caused by the reactivation of the varicella-zoster virus, causing a painful unilateral blistering rash</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/cellulitis3.jpeg" 
          alt="Shingles dermatomal rash" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/cellulitis.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Shingles (Herpes Zoster) is caused by the same virus responsible for chickenpox—the <em>Varicella-Zoster Virus (VZV)</em>. After a person recovers from chickenpox, the virus stays dormant in cranial nerve and dorsal root ganglia for decades. If the immune system weakens with age, stress, or illness, the virus can reactivate and travel down sensory nerve fibers to the skin.
        </p>
      </div>

      <div className="disease-section">
        <h2>Who is at Risk?</h2>
        <ul>
          <li>Anyone who has previously had chickenpox</li>
          <li>Adults aged 50 and older (risk increases steadily with age)</li>
          <li>People with weakened immune systems due to cancer treatments, HIV, or immunosuppressant medications</li>
          <li>Periods of severe emotional or physical stress</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Phases & Clinical Symptoms</h2>
        <ul>
          <li><strong>Prodromal Phase (1 to 5 days before rash)</strong>: Localized burning, tingling, numbness, or shooting nerve pain along a specific nerve pathway. Often accompanied by headache and fatigue.</li>
          <li><strong>Eruptive Phase</strong>: A distinctive red rash that erupts into clusters of fluid-filled blisters (vesicles).</li>
          <li><strong>Dermatomal Distribution</strong>: The rash almost always appears in a distinct band or stripe on one side of the body or face (unilateral).</li>
          <li><strong>Crusting Phase (7 to 10 days)</strong>: Blisters break open, dry up, and form crusts that gradually heal over 2 to 4 weeks.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Complications & Red Flags</h2>
        <ul>
          <li><strong>Post-Herpetic Neuralgia (PHN)</strong>: Chronic, debilitating nerve pain persisting for months or years after the rash clears.</li>
          <li><strong>Herpes Zoster Ophthalmicus</strong>: Shingles involving the eye or forehead, which can cause permanent vision loss if not treated urgently by an ophthalmologist.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment & Prevention</h2>
        <h3>1. Antiviral Therapy:</h3>
        <ul>
          <li>Prescription oral antivirals (<strong>Valacyclovir, Acyclovir, or Famciclovir</strong>) started within 72 hours of rash onset dramatically speed healing, shorten pain duration, and reduce the risk of PHN.</li>
        </ul>

        <h3>2. Pain Control:</h3>
        <ul>
          <li>NSAIDs, acetaminophen, topical lidocaine patches, or gabapentin/pregabalin for neuropathic nerve pain.</li>
          <li>Cool compresses and calamine lotion to soothe itching blisters.</li>
        </ul>

        <h3>3. Vaccination:</h3>
        <ul>
          <li>The recombinant zoster vaccine (<strong>Shingrix</strong>) is over 90% effective at preventing shingles and post-herpetic neuralgia in adults aged 50 and older.</li>
        </ul>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Shingles;
