import React, { useState, useEffect, useRef } from "react";
import { jsPDF } from "jspdf";
import { getPassportHistory } from "../api";
import "../styles/SkinPassport.css";

// ─── Helpers ────────────────────────────────────────────────────────────────

const getUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?._id || user?.id || null;
  } catch {
    return null;
  }
};

const getUserName = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.name || user?.email || "Patient";
  } catch {
    return "Patient";
  }
};

const getStorageKey = (userId) => `passport_entries_${userId}`;

const loadJournalEntries = (userId) => {
  if (!userId) return [];
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(userId))) || [];
  } catch {
    return [];
  }
};

const saveJournalEntries = (userId, entries) => {
  if (!userId) return;
  localStorage.setItem(getStorageKey(userId), JSON.stringify(entries));
};

const formatDate = (dateString) => {
  if (!dateString) return "Unknown date";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Unknown date";
  }
};

const formatDateShort = (dateString) => {
  if (!dateString) return "";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
};

const getConditionFromEntry = (entry) => {
  if (entry.diagnosis?.condition) return entry.diagnosis.condition;
  try {
    const legacy = entry.legacyResults?.predictionResults?.[0];
    if (legacy?.predicted_class) return legacy.predicted_class;
  } catch {}
  return "Unknown Condition";
};

const getConfidenceFromEntry = (entry) => {
  if (entry.diagnosis?.confidence != null)
    return Math.round(entry.diagnosis.confidence);
  try {
    const legacy = entry.legacyResults?.predictionResults?.[0];
    if (legacy?.confidence != null)
      return Math.round(legacy.confidence * 100);
  } catch {}
  return null;
};

const getUrgencyFromEntry = (entry) => {
  return entry.recommendation?.urgency || "moderate";
};

const urgencyBadgeClass = (urgency) => {
  switch ((urgency || "").toLowerCase()) {
    case "low":
      return "badge-low";
    case "high":
    case "urgent":
      return "badge-high";
    default:
      return "badge-moderate";
  }
};

const SYMPTOM_OPTIONS = [
  "Itching",
  "Redness",
  "Swelling",
  "Pain",
  "Scaling",
  "Pus/Discharge",
  "Burning",
  "Blistering",
];

const BODY_AREAS = [
  "Face",
  "Scalp",
  "Arms",
  "Legs",
  "Chest",
  "Back",
  "Hands",
  "Feet",
  "Other",
];

// ─── Sub-components ─────────────────────────────────────────────────────────

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`sp-toast sp-toast--${type}`}>
      <span>{message}</span>
      <button className="sp-toast__close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
};

// ─── Timeline Tab ────────────────────────────────────────────────────────────

const TimelineTab = ({ aiEntries, journalEntries, onAddEntry }) => {
  const merged = [
    ...aiEntries.map((e) => ({ ...e, _type: "ai" })),
    ...journalEntries.map((e) => ({ ...e, _type: "journal" })),
  ].sort((a, b) => {
    const da = new Date(a.date || a.createdAt || 0);
    const db = new Date(b.date || b.createdAt || 0);
    return db - da;
  });

  if (merged.length === 0) {
    return (
      <div className="sp-empty-state">
        <div className="sp-empty-icon">📋</div>
        <h3>Your Passport is Empty</h3>
        <p>
          Start tracking your skin health journey by adding a journal entry or
          running an AI scan.
        </p>
        <div className="sp-empty-actions">
          <button className="sp-btn sp-btn--primary" onClick={onAddEntry}>
            + Add Journal Entry
          </button>
          <a href="/skin-check" className="sp-btn sp-btn--outline">
            Run AI Scan
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="sp-timeline">
      <div className="sp-timeline__line" />
      {merged.map((entry, idx) =>
        entry._type === "ai" ? (
          <AiTimelineCard key={`ai-${entry._id}-${idx}`} entry={entry} />
        ) : (
          <JournalTimelineCard
            key={`journal-${entry.id}-${idx}`}
            entry={entry}
          />
        )
      )}
    </div>
  );
};

const AiTimelineCard = ({ entry }) => {
  const condition = getConditionFromEntry(entry);
  const confidence = getConfidenceFromEntry(entry);
  const urgency = getUrgencyFromEntry(entry);
  const dateStr = entry.date || entry.createdAt;

  const symptoms = entry.symptoms
    ? Object.entries(entry.symptoms)
        .filter(([, v]) => v === "yes" || v === true)
        .map(([k]) => k)
    : [];

  return (
    <div className="sp-timeline__card sp-timeline__card--ai">
      <div className="sp-timeline__dot sp-timeline__dot--ai" />
      <div className="sp-card__badge-row">
        <span className="sp-date-badge">{formatDateShort(dateStr)}</span>
        <span className="sp-type-badge sp-type-badge--ai">🤖 AI Scan</span>
        {urgency && (
          <span className={`sp-urgency-badge ${urgencyBadgeClass(urgency)}`}>
            {urgency}
          </span>
        )}
      </div>
      <h4 className="sp-card__condition">{condition}</h4>
      {confidence != null && (
        <div className="sp-confidence-bar">
          <div className="sp-confidence-bar__track">
            <div
              className="sp-confidence-bar__fill sp-confidence-bar__fill--ai"
              style={{ width: `${Math.min(confidence, 100)}%` }}
            />
          </div>
          <span className="sp-confidence-bar__label">{confidence}% confidence</span>
        </div>
      )}
      {symptoms.length > 0 && (
        <div className="sp-card__symptoms">
          {symptoms.map((s) => (
            <span key={s} className="sp-symptom-chip">
              {s}
            </span>
          ))}
        </div>
      )}
      <div className="sp-card__meta">{formatDate(dateStr)}</div>
    </div>
  );
};

const JournalTimelineCard = ({ entry }) => {
  return (
    <div className="sp-timeline__card sp-timeline__card--journal">
      <div className="sp-timeline__dot sp-timeline__dot--journal" />
      <div className="sp-card__badge-row">
        <span className="sp-date-badge">{formatDateShort(entry.date)}</span>
        <span className="sp-type-badge sp-type-badge--journal">
          📝 Journal
        </span>
        {entry.severity && (
          <span
            className={`sp-urgency-badge ${
              entry.severity === "Severe"
                ? "badge-high"
                : entry.severity === "Moderate"
                ? "badge-moderate"
                : "badge-low"
            }`}
          >
            {entry.severity}
          </span>
        )}
      </div>
      <h4 className="sp-card__condition">
        {entry.bodyArea || "General"} — Personal Note
      </h4>
      {entry.symptoms && entry.symptoms.length > 0 && (
        <div className="sp-card__symptoms">
          {entry.symptoms.map((s) => (
            <span key={s} className="sp-symptom-chip sp-symptom-chip--journal">
              {s}
            </span>
          ))}
        </div>
      )}
      {entry.description && (
        <p className="sp-card__description">{entry.description}</p>
      )}
      {entry.photo && (
        <div className="sp-card__photo">
          <img src={entry.photo} alt="Journal entry" />
        </div>
      )}
      {entry.linkedScanId && (
        <div className="sp-card__linked">
          🔗 Linked scan: <code>{entry.linkedScanId}</code>
        </div>
      )}
      <div className="sp-card__meta">{formatDate(entry.date)}</div>
    </div>
  );
};

// ─── Add Entry Tab ───────────────────────────────────────────────────────────

const today = () => new Date().toISOString().slice(0, 10);

const AddEntryTab = ({ userId, aiEntries, onSaved }) => {
  const [form, setForm] = useState({
    date: today(),
    bodyArea: "Face",
    symptoms: [],
    description: "",
    photo: null,
    severity: "Mild",
    linkedScanId: "",
  });
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const handleSymptomToggle = (sym) => {
    setForm((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(sym)
        ? prev.symptoms.filter((s) => s !== sym)
        : [...prev.symptoms, sym],
    }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((prev) => ({ ...prev, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    const entry = {
      ...form,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const existing = loadJournalEntries(userId);
    saveJournalEntries(userId, [entry, ...existing]);
    setSaving(false);
    onSaved(entry);
    setForm({
      date: today(),
      bodyArea: "Face",
      symptoms: [],
      description: "",
      photo: null,
      severity: "Mild",
      linkedScanId: "",
    });
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="sp-add-entry">
      <div className="sp-section-header">
        <h3>📝 Add Journal Entry</h3>
        <p>Record your skin observations, symptoms, and progress notes.</p>
      </div>

      <form className="sp-form" onSubmit={handleSubmit}>
        {/* Date */}
        <div className="sp-form__group">
          <label className="sp-form__label">Date</label>
          <input
            type="date"
            className="sp-form__input"
            value={form.date}
            max={today()}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, date: e.target.value }))
            }
            required
          />
        </div>

        {/* Body Area */}
        <div className="sp-form__group">
          <label className="sp-form__label">Body Area</label>
          <select
            className="sp-form__select"
            value={form.bodyArea}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, bodyArea: e.target.value }))
            }
          >
            {BODY_AREAS.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </div>

        {/* Symptoms */}
        <div className="sp-form__group">
          <label className="sp-form__label">Symptoms</label>
          <div className="sp-checkbox-grid">
            {SYMPTOM_OPTIONS.map((sym) => (
              <label key={sym} className="sp-checkbox-label">
                <input
                  type="checkbox"
                  checked={form.symptoms.includes(sym)}
                  onChange={() => handleSymptomToggle(sym)}
                  className="sp-checkbox-input"
                />
                <span className="sp-checkbox-custom" />
                {sym}
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="sp-form__group">
          <label className="sp-form__label">Description</label>
          <textarea
            className="sp-form__textarea"
            placeholder="Describe what you're noticing — changes, triggers, duration..."
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            rows={4}
          />
        </div>

        {/* Photo */}
        <div className="sp-form__group">
          <label className="sp-form__label">Photo (optional)</label>
          <div
            className="sp-upload-area"
            onClick={() => fileRef.current?.click()}
          >
            {form.photo ? (
              <img
                src={form.photo}
                alt="Preview"
                className="sp-upload-preview"
              />
            ) : (
              <>
                <span className="sp-upload-icon">📷</span>
                <span>Click to upload image</span>
                <span className="sp-upload-hint">JPG, PNG up to 5 MB</span>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handlePhoto}
          />
          {form.photo && (
            <button
              type="button"
              className="sp-btn-text"
              onClick={() => {
                setForm((prev) => ({ ...prev, photo: null }));
                if (fileRef.current) fileRef.current.value = "";
              }}
            >
              Remove photo
            </button>
          )}
        </div>

        {/* Severity */}
        <div className="sp-form__group">
          <label className="sp-form__label">Severity</label>
          <div className="sp-radio-group">
            {["Mild", "Moderate", "Severe"].map((sev) => (
              <label key={sev} className="sp-radio-label">
                <input
                  type="radio"
                  name="severity"
                  value={sev}
                  checked={form.severity === sev}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, severity: sev }))
                  }
                  className="sp-radio-input"
                />
                <span
                  className={`sp-radio-btn sp-radio-btn--${sev.toLowerCase()}`}
                >
                  {sev}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Linked Scan */}
        <div className="sp-form__group">
          <label className="sp-form__label">
            Link to AI Scan (optional)
          </label>
          <select
            className="sp-form__select"
            value={form.linkedScanId}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, linkedScanId: e.target.value }))
            }
          >
            <option value="">— No linked scan —</option>
            {aiEntries.slice(0, 10).map((entry) => (
              <option key={entry._id} value={entry._id}>
                {formatDate(entry.date || entry.createdAt)} —{" "}
                {getConditionFromEntry(entry)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="sp-btn sp-btn--primary sp-btn--full"
          disabled={saving}
        >
          {saving ? "Saving…" : "💾 Save to Passport"}
        </button>
      </form>
    </div>
  );
};

// ─── Export Tab ──────────────────────────────────────────────────────────────

const ExportTab = ({ aiEntries, journalEntries, userName }) => {
  const [consent, setConsent] = useState(false);
  const [generating, setGenerating] = useState(false);

  const generatePDF = () => {
    if (!consent) return;
    setGenerating(true);
    try {
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W = 210;
      const margin = 18;
      const usable = W - margin * 2;
      let y = 0;

      const teal = [23, 107, 83];
      const purple = [111, 66, 193];
      const darkGray = [40, 40, 40];
      const midGray = [100, 100, 100];
      const lightGray = [240, 240, 240];

      // ── Cover page ──
      doc.setFillColor(...teal);
      doc.rect(0, 0, W, 60, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(26);
      doc.setFont("helvetica", "bold");
      doc.text("🩺 Skin Health Passport", margin, 28);

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      doc.text("Personal Health Summary — DermaVision AI", margin, 38);

      doc.setFontSize(10);
      doc.text(`Patient: ${userName}`, margin, 50);
      doc.text(
        `Generated: ${new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}`,
        margin,
        56
      );

      y = 75;

      // ── Stats row ──
      const totalScans = aiEntries.length;
      const totalJournal = journalEntries.length;

      const conditions = aiEntries
        .map(getConditionFromEntry)
        .filter((c) => c !== "Unknown Condition");

      const conditionCount = {};
      conditions.forEach((c) => {
        conditionCount[c] = (conditionCount[c] || 0) + 1;
      });
      const mostCommon =
        Object.entries(conditionCount).sort((a, b) => b[1] - a[1])[0]?.[0] ||
        "N/A";

      const allDates = [
        ...aiEntries.map((e) => e.date || e.createdAt),
        ...journalEntries.map((e) => e.date),
      ]
        .filter(Boolean)
        .map((d) => new Date(d))
        .sort((a, b) => a - b);

      const firstDate = allDates[0] ? formatDate(allDates[0]) : "N/A";
      const lastDate = allDates[allDates.length - 1]
        ? formatDate(allDates[allDates.length - 1])
        : "N/A";

      const stats = [
        { label: "AI Scans", value: totalScans },
        { label: "Journal Entries", value: totalJournal },
        { label: "Most Common", value: mostCommon },
        { label: "First Entry", value: firstDate },
        { label: "Last Entry", value: lastDate },
      ];

      doc.setFillColor(...lightGray);
      doc.roundedRect(margin, y - 6, usable, 30, 3, 3, "F");

      doc.setTextColor(...darkGray);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      stats.forEach((s, i) => {
        const x = margin + i * (usable / stats.length) + 2;
        doc.text(String(s.value), x, y + 6);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...midGray);
        doc.text(s.label, x, y + 12);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(...darkGray);
      });

      y += 40;

      // ── Section 1: AI Scans ──
      if (aiEntries.length > 0) {
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...teal);
        doc.text("Section 1 — AI Scan History", margin, y);
        y += 2;
        doc.setDrawColor(...teal);
        doc.setLineWidth(0.5);
        doc.line(margin, y, margin + usable, y);
        y += 7;

        // Table header
        const cols = [42, 52, 28, 30, usable - 152];
        const headers = ["Date", "Condition", "Confidence", "Urgency", "Symptoms"];
        let x = margin;
        doc.setFillColor(...teal);
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont("helvetica", "bold");
        doc.rect(margin, y - 5, usable, 8, "F");
        headers.forEach((h, i) => {
          doc.text(h, x + 2, y);
          x += cols[i];
        });
        y += 5;

        doc.setTextColor(...darkGray);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);

        aiEntries.forEach((entry, idx) => {
          if (y > 270) {
            doc.addPage();
            y = 20;
          }
          const bg = idx % 2 === 0 ? [250, 250, 250] : [255, 255, 255];
          doc.setFillColor(...bg);
          doc.rect(margin, y - 4, usable, 8, "F");

          const rowData = [
            formatDate(entry.date || entry.createdAt),
            getConditionFromEntry(entry),
            `${getConfidenceFromEntry(entry) ?? "—"}%`,
            getUrgencyFromEntry(entry),
            entry.symptoms
              ? Object.entries(entry.symptoms)
                  .filter(([, v]) => v === "yes" || v === true)
                  .map(([k]) => k)
                  .slice(0, 3)
                  .join(", ") || "—"
              : "—",
          ];

          x = margin;
          rowData.forEach((val, i) => {
            const text = doc.splitTextToSize(String(val), cols[i] - 4);
            doc.text(text[0], x + 2, y);
            x += cols[i];
          });
          y += 8;
        });
        y += 10;
      }

      // ── Section 2: Journal Entries ──
      if (journalEntries.length > 0) {
        if (y > 230) {
          doc.addPage();
          y = 20;
        }
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...purple);
        doc.text("Section 2 — Journal Entries", margin, y);
        y += 2;
        doc.setDrawColor(...purple);
        doc.setLineWidth(0.5);
        doc.line(margin, y, margin + usable, y);
        y += 8;

        journalEntries.forEach((entry) => {
          if (y > 260) {
            doc.addPage();
            y = 20;
          }
          doc.setFillColor(...lightGray);
          doc.roundedRect(margin, y - 4, usable, 28, 2, 2, "F");

          doc.setTextColor(...darkGray);
          doc.setFontSize(10);
          doc.setFont("helvetica", "bold");
          doc.text(
            `${formatDate(entry.date)} — ${entry.bodyArea || "General"} (${
              entry.severity || "Mild"
            })`,
            margin + 4,
            y + 4
          );

          doc.setFont("helvetica", "normal");
          doc.setFontSize(8.5);
          doc.setTextColor(...midGray);
          if (entry.symptoms && entry.symptoms.length > 0) {
            doc.text(
              `Symptoms: ${entry.symptoms.join(", ")}`,
              margin + 4,
              y + 11
            );
          }
          if (entry.description) {
            const lines = doc.splitTextToSize(entry.description, usable - 8);
            doc.text(lines.slice(0, 2).join(" "), margin + 4, y + 18);
          }

          y += 32;
        });
        y += 6;
      }

      // ── Footer on all pages ──
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFontSize(8);
        doc.setTextColor(...midGray);
        doc.text(
          "Generated by DermaVision AI — For healthcare provider reference only",
          margin,
          292
        );
        doc.text(`Page ${p} of ${totalPages}`, W - margin - 20, 292);
      }

      const dateStr = new Date().toISOString().slice(0, 10);
      doc.save(`skin-health-passport-${dateStr}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
    }
    setGenerating(false);
  };

  const handlePrint = () => window.print();

  return (
    <div className="sp-export">
      <div className="sp-section-header">
        <h3>📄 Export Your Health Summary</h3>
        <p>
          Generate a comprehensive PDF to share with your healthcare provider.
        </p>
      </div>

      <div className="sp-export__card">
        <div className="sp-export__illustration">🏥</div>
        <h4>Health Summary Report</h4>
        <p>
          Your report will include AI scan history, journal entries, symptoms,
          and a statistics summary — formatted for clinical review.
        </p>

        <div className="sp-export__stats">
          <div className="sp-export__stat">
            <span className="sp-export__stat-value">{aiEntries.length}</span>
            <span className="sp-export__stat-label">AI Scans</span>
          </div>
          <div className="sp-export__stat">
            <span className="sp-export__stat-value">
              {journalEntries.length}
            </span>
            <span className="sp-export__stat-label">Journal Entries</span>
          </div>
          <div className="sp-export__stat">
            <span className="sp-export__stat-value">
              {aiEntries.length + journalEntries.length}
            </span>
            <span className="sp-export__stat-label">Total Records</span>
          </div>
        </div>

        <label className="sp-consent-label">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="sp-consent-checkbox"
          />
          <span className="sp-consent-custom" />
          <span className="sp-consent-text">
            I consent to generating a health summary for sharing with my
            healthcare provider. This summary will include: scan history,
            symptoms, and personal notes.
          </span>
        </label>

        <div className="sp-export__actions">
          <button
            className="sp-btn sp-btn--primary"
            disabled={!consent || generating}
            onClick={generatePDF}
          >
            {generating ? "Generating…" : "⬇ Generate PDF"}
          </button>
          <button
            className="sp-btn sp-btn--outline"
            onClick={handlePrint}
            disabled={!consent}
          >
            🖨 Print
          </button>
        </div>

        {!consent && (
          <p className="sp-consent-hint">
            Please check the consent box above to enable export.
          </p>
        )}
      </div>
    </div>
  );
};

// ─── Main Page ───────────────────────────────────────────────────────────────

const TABS = ["Timeline", "Add Entry", "Export"];

const SkinPassport = () => {
  const [activeTab, setActiveTab] = useState("Timeline");
  const [aiEntries, setAiEntries] = useState([]);
  const [journalEntries, setJournalEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const userId = getUserId();
  const userName = getUserName();

  const showToast = (message, type = "success") =>
    setToast({ message, type });

  const dismissToast = () => setToast(null);

  // Load AI history
  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const data = await getPassportHistory(50);
        const list = Array.isArray(data) ? data : data?.history || [];
        setAiEntries(list);
      } catch (err) {
        console.warn("Could not load AI history:", err);
        setAiEntries([]);
      }
      setLoading(false);
    };
    fetchHistory();
  }, []);

  // Load journal entries
  useEffect(() => {
    setJournalEntries(loadJournalEntries(userId));
  }, [userId]);

  const handleEntrySaved = (entry) => {
    setJournalEntries((prev) => [entry, ...prev]);
    showToast("✅ Entry saved to your Passport!", "success");
    setActiveTab("Timeline");
  };

  return (
    <div className="sp-root">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={dismissToast}
        />
      )}

      {/* Header */}
      <div className="sp-header">
        <div className="sp-header__content">
          <div className="sp-header__left">
            <h1 className="sp-header__title">🩺 My Skin Health Passport</h1>
            <p className="sp-header__subtitle">
              Private &amp; secure — your personal skin health timeline
            </p>
          </div>
          <div className="sp-header__actions">
            <button
              className="sp-btn sp-btn--outline-white"
              onClick={() => setActiveTab("Export")}
            >
              📄 Export PDF
            </button>
            <button
              className="sp-btn sp-btn--white"
              onClick={() => setActiveTab("Add Entry")}
            >
              + Add Entry
            </button>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="sp-tabs">
        <div className="sp-tabs__bar">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`sp-tabs__btn ${
                activeTab === tab ? "sp-tabs__btn--active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "Timeline" && "📅 "}
              {tab === "Add Entry" && "✏️ "}
              {tab === "Export" && "📤 "}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="sp-content">
        {loading && activeTab === "Timeline" ? (
          <div className="sp-loading">
            <div className="sp-spinner" />
            <p>Loading your health history…</p>
          </div>
        ) : activeTab === "Timeline" ? (
          <TimelineTab
            aiEntries={aiEntries}
            journalEntries={journalEntries}
            onAddEntry={() => setActiveTab("Add Entry")}
          />
        ) : activeTab === "Add Entry" ? (
          <AddEntryTab
            userId={userId}
            aiEntries={aiEntries}
            onSaved={handleEntrySaved}
          />
        ) : (
          <ExportTab
            aiEntries={aiEntries}
            journalEntries={journalEntries}
            userName={userName}
          />
        )}
      </div>
    </div>
  );
};

export default SkinPassport;
