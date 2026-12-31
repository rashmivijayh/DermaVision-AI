import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/DiseaseDetails.css';

const Folliculitis = () => {
  return (
    <div className="disease-detail-container">
      <div className="disease-header">
        <h1 className="disease-title">Folliculitis</h1>
        <p className="disease-subtitle">An infection or inflammation of the hair follicles presenting as small, itchy red bumps or pustules</p>
      </div>

      <div className="disease-image-container">
        <img 
          src="/images/impetigo1.jpg" 
          alt="Folliculitis bumps" 
          className="disease-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/impetigo.jpg"; }}
        />
      </div>

      <div className="disease-section">
        <h2>Overview</h2>
        <p>
          Folliculitis is a common dermatological condition in which hair follicles become inflamed or infected. It typically starts as small, tender red bumps or white-headed pimples around hair follicles. While mild cases resolve with basic self-care, persistent or deep infections can spread, cause boils (furuncles), and lead to permanent hair loss or scarring.
        </p>
      </div>

      <div className="disease-section">
        <h2>Types & Causes</h2>
        <ul>
          <li><strong>Bacterial Folliculitis</strong>: Most frequently caused by <em>Staphylococcus aureus</em> bacteria normally living on the skin, invading damaged follicles.</li>
          <li><strong>Hot Tub Folliculitis (Pseudomonas Folliculitis)</strong>: Caused by <em>Pseudomonas aeruginosa</em> bacteria thriving in warm, poorly chlorinated hot tubs and heated pools.</li>
          <li><strong>Pityrosporum (Malassezia) Folliculitis</strong>: A fungal folliculitis caused by yeast overgrowth, presenting as intensely itchy pustules on the chest, upper back, and shoulders.</li>
          <li><strong>Pseudofolliculitis Barbae</strong>: "Razor bumps" caused by ingrown hairs curling back into the skin after close shaving.</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Clinical Features & Signs</h2>
        <ul>
          <li>Clusters of small red bumps or white-tipped pimples centered around hair follicles</li>
          <li>Pus-filled blisters that break open and crust over</li>
          <li>Itchy, burning, or tender skin in the affected region</li>
          <li>Common distribution: Beard area, scalp, thighs, buttocks, armpits, and upper back</li>
        </ul>
      </div>

      <div className="disease-section">
        <h2>Treatment & Care</h2>
        <h3>1. Home Care & Prevention:</h3>
        <ul>
          <li>Apply a warm, moist compress to promote drainage and soothe pain.</li>
          <li>Wash with antibacterial or benzoyl peroxide cleanser twice daily.</li>
          <li>Avoid tight clothing that rubs against the skin; use a clean razor and shaving cream.</li>
        </ul>

        <h3>2. Medical Treatments:</h3>
        <ul>
          <li><strong>Topical Antibiotics</strong>: Clindamycin or Mupirocin ointment for localized bacterial cases.</li>
          <li><strong>Oral Antibiotics</strong>: Cephalexin or Doxycycline for widespread, deep, or recurrent infections.</li>
          <li><strong>Topical / Oral Antifungals</strong>: Ketoconazole or Itraconazole for Pityrosporum fungal folliculitis.</li>
        </ul>
      </div>

      <div className="back-button-container">
        <Link to="/awareness" className="back-button">Back to Disease Library</Link>
      </div>
    </div>
  );
};

export default Folliculitis;
