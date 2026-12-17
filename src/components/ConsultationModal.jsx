import React, { useState, useEffect } from "react";
import "./ConsultationModal.css";

const WHATSAPP_NUMBER = "919168689163";

const CONSULTATION_TYPES = [
  "Kitchen Garden",
  "Terrace Garden",
  "Hydroponics",
  "Farm Development",
  "Other",
];

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultType = "Other",
  tileTitle = "",
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    location: "",
    consultationType: CONSULTATION_TYPES.includes(defaultType) ? defaultType : "Other",
    availableArea: "",
    consultationMode: "Online",
    briefRequirements: "",
  });
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        consultationType: CONSULTATION_TYPES.includes(defaultType) ? defaultType : "Other",
      }));
      setError("");
    }
  }, [isOpen, defaultType]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files || []);
    setPhotos(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.mobile.trim() || !formData.location.trim()) {
      setError("Please fill in Full Name, Mobile Number, and Location.");
      return;
    }

    const lines = [
      "*New Consultation Enquiry - Deccan Greens*",
      "",
      ...(tileTitle ? [`*Service:* ${tileTitle}`] : []),
      `*Full Name:* ${formData.fullName.trim()}`,
      `*Mobile Number:* ${formData.mobile.trim()}`,
      `*Location:* ${formData.location.trim()}`,
      `*Consultation Type:* ${formData.consultationType}`,
      `*Available Area:* ${formData.availableArea.trim() || "Not specified"}`,
      `*Consultation Mode:* ${formData.consultationMode}`,
      `*Brief Requirements:* ${formData.briefRequirements.trim() || "Not specified"}`,
      photos.length > 0
        ? `*Site Photos:* ${photos.length} photo(s) selected (${photos
            .map((f) => f.name)
            .join(", ")}) - I will attach them here.`
        : `*Site Photos:* Not provided`,
    ];

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setPhotos([]);
    onClose();
  };

  return (
    <div className="consult-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book a Consultation">
      <div className="consult-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="consult-modal-close"
          onClick={onClose}
          aria-label="Close consultation form"
        >
          &times;
        </button>

        <div className="consult-modal-header">
          <h2>Book a Consultation</h2>
          {tileTitle && <p className="consult-modal-subtitle">Service: {tileTitle}</p>}
        </div>

        <form className="consult-form" onSubmit={handleSubmit}>
          {error && <div className="consult-error">{error}</div>}

          <div className="consult-grid">
            <div className="consult-field">
              <label htmlFor="dg-consult-name">Full Name *</label>
              <input
                id="dg-consult-name"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="consult-field">
              <label htmlFor="dg-consult-mobile">Mobile Number *</label>
              <input
                id="dg-consult-mobile"
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="e.g., 9876543210"
                required
              />
            </div>
          </div>

          <div className="consult-grid">
            <div className="consult-field">
              <label htmlFor="dg-consult-location">Location *</label>
              <input
                id="dg-consult-location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City / Area"
                required
              />
            </div>

            <div className="consult-field">
              <label htmlFor="dg-consult-area">Available Area</label>
              <input
                id="dg-consult-area"
                type="text"
                name="availableArea"
                value={formData.availableArea}
                onChange={handleChange}
                placeholder="e.g., 200 sq. ft. / 1 Acre"
              />
            </div>
          </div>

          <div className="consult-grid">
            <div className="consult-field">
              <label htmlFor="dg-consult-type">Consultation Type</label>
              <select
                id="dg-consult-type"
                name="consultationType"
                value={formData.consultationType}
                onChange={handleChange}
              >
                {CONSULTATION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="consult-field">
              <label>Consultation Mode</label>
              <div className="consult-radio-group">
                {["Online", "Site Visit"].map((mode) => (
                  <label key={mode} className={`consult-radio-pill ${formData.consultationMode === mode ? "active" : ""}`}>
                    <input
                      type="radio"
                      name="consultationMode"
                      value={mode}
                      checked={formData.consultationMode === mode}
                      onChange={handleChange}
                    />
                    <span>{mode}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="consult-field">
            <label htmlFor="dg-consult-req">Brief Requirements</label>
            <textarea
              id="dg-consult-req"
              name="briefRequirements"
              rows="3"
              value={formData.briefRequirements}
              onChange={handleChange}
              placeholder="Tell us about your space, crops, or project goals..."
            />
          </div>

          <div className="consult-field">
            <label htmlFor="dg-consult-photos">Upload Site Photos (Optional)</label>
            <input
              id="dg-consult-photos"
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoChange}
              className="consult-file-input"
            />
            {photos.length > 0 && (
              <p className="consult-photo-hint">
                {photos.length} photo(s) selected. WhatsApp will open with your details prefilled; please attach these photo(s) directly in the chat.
              </p>
            )}
          </div>

          <button type="submit" className="consult-submit-btn">
            Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
