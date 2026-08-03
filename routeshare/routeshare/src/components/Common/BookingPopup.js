import React, { useState } from "react";

import axios from "axios";

import "./BookingPopup.css";

import { useAuth } from "../../context/AuthContext";

function BookingPopup({ offer, onSubmit, onCancel }) {

  const { user } = useAuth();


  const [form, setForm] = useState({
    name: user?.name || "",
    contact: user?.contact || "",
    extension: user?.extension || "",
    destination: offer?.destination || "",
  });

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {

    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  };

  const validate = () => {

    const next = {};

    if (!form.name.trim()) next.name = "Name is required";

    if (!form.contact.trim()) next.contact = "Contact is required";

    else if (!/^\d{10}$/.test(form.contact.trim()))

      next.contact = "Enter a valid 10-digit number";

    if (!form.extension.trim()) next.extension = "Extension is required";

    if (!form.destination.trim()) next.destination = "Destination is required";

    setErrors(next);

    return Object.keys(next).length === 0;

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validate()) return;

    onSubmit(form);

  };

  return (

    <div className="popup-overlay" role="dialog" aria-modal="true">

      <div className="popup-card">

        <div className="popup-header">

          <h3>Book a Seat</h3>

          <button

            type="button"

            className="popup-close"

            onClick={onCancel}

            aria-label="Close"

          >

            ×

          </button>

        </div>

        <p className="popup-offer-summary">
          With <strong>{offer?.name}</strong> · {offer?.startPoint} →{" "}
          {offer?.destination} ·{" "}
          {offer?.departureTime
            ? new Date(`1970-01-01T${offer.departureTime}`).toLocaleTimeString(
              "en-US",
              {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              }
            )
            : ""}
        </p>



        <form className="popup-form" onSubmit={handleSubmit} noValidate>

          <label className="popup-field">

            <span>Name</span>

            <input

              type="text"

              name="name"

              value={form.name}

              onChange={handleChange}

              placeholder="Your full name"

            />

            {errors.name && <small className="popup-error">{errors.name}</small>}

          </label>



          <label className="popup-field">

            <span>Contact</span>

            <input

              type="tel"

              name="contact"

              value={form.contact}

              onChange={handleChange}

              placeholder="10-digit mobile number"

            />

            {errors.contact && (

              <small className="popup-error">{errors.contact}</small>

            )}

          </label>



          <label className="popup-field">

            <span>Extension</span>

            <input

              type="text"

              name="extension"

              value={form.extension}

              onChange={handleChange}

              placeholder="Office extension"

            />

            {errors.extension && (

              <small className="popup-error">{errors.extension}</small>

            )}

          </label>



          <label className="popup-field">

            <span>Destination</span>

            <input

              type="text"

              name="destination"

              value={form.destination}

              onChange={handleChange}

            />

            {errors.destination && (

              <small className="popup-error">{errors.destination}</small>

            )}

          </label>



          <div className="popup-actions">

            <button type="button" className="btn btn-secondary" onClick={onCancel}>

              Cancel

            </button>

            <button type="submit" className="btn btn-primary">

              Submit

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}



export default BookingPopup;



