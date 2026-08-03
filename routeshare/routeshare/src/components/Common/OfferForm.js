import { useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";


import { START_POINTS, DESTINATIONS } from "../../data/poolData";
import axios from "axios";



function todayISO() {

  const d = new Date();

  const yyyy = d.getFullYear();

  const mm = String(d.getMonth() + 1).padStart(2, "0");

  const dd = String(d.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;

}



function OfferForm({ todayMode = false }) {

  const navigate = useNavigate();

  const { user } = useAuth();




  const initialForm = useMemo(() => {

    const today = todayISO();

    return {

      name: user.name || "",

      contact: user.contact || "",

      extension: user.extension || "",

      destination: "",

      startPoint: user.defaultStartPoint || "",

      route: "",

      fromDate: todayMode ? today : "",

      tillDate: todayMode ? today : "",

      departureTime: "",

      availableSeats: 1,

    };

  }, [user, todayMode]);



  const [form, setForm] = useState(initialForm);

  const [errors, setErrors] = useState({});



  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({

      ...prev,

      [name]: name === "availableSeats" ? Number(value) : value,

    }));

    setErrors((prev) => ({ ...prev, [name]: undefined }));

  };



  const validate = () => {

    const next = {};

    if (!form.name.trim()) next.name = "Required";

    if (!/^\d{10}$/.test(form.contact.trim()))

      next.contact = "Enter a valid 10-digit number";

    if (!form.extension.trim()) next.extension = "Required";

    if (!form.destination.trim()) next.destination = "Required";

    if (!form.startPoint) next.startPoint = "Required";

    if (!form.route.trim()) next.route = "Required";

    if (!form.fromDate) next.fromDate = "Required";

    if (!form.tillDate) next.tillDate = "Required";

    else if (form.fromDate && form.tillDate < form.fromDate)

      next.tillDate = "Till Date cannot be before From Date";

    if (!/^\d{2}:\d{2}$/.test(form.departureTime))

      next.departureTime = "Use HH:MM format";

    if (form.availableSeats < 1 || form.availableSeats > 6)

      next.availableSeats = "Seats must be between 1 and 6";

    setErrors(next);

    return Object.keys(next).length === 0;

  };



  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    try {

      const offerData = {
        ...form,
        ownerId: user.email,
        rideType: todayMode ? "Today" : "Offer Pool"
      };

      await axios.post(
        "https://localhost:7278/api/OfferPool",
        offerData
      );

      alert("Offer Added Successfully");

      navigate("/my-offers");

    } catch (error) {

      console.error(error);

      alert("Failed to save offer.");

    }

  };



  const handleReset = () => {

    setForm(initialForm);

    setErrors({});

  };



  return (

    <form className="offer-form" onSubmit={handleSubmit} noValidate>

      <div className="form-grid">

        <label className="form-field">

          <span>Name *</span>

          <input

            type="text"

            name="name"

            value={form.name}

            onChange={handleChange}

            placeholder="Full name"

          />

          {errors.name && <small className="form-error">{errors.name}</small>}

        </label>



        <label className="form-field">

          <span>Contact *</span>

          <input

            type="tel"

            name="contact"

            value={form.contact}

            onChange={handleChange}

            placeholder="10-digit mobile number"

          />

          {errors.contact && (

            <small className="form-error">{errors.contact}</small>

          )}

        </label>



        <label className="form-field">

          <span>Extension *</span>

          <input

            type="text"

            name="extension"

            value={form.extension}

            onChange={handleChange}

            placeholder="Office extension"

          />

          {errors.extension && (

            <small className="form-error">{errors.extension}</small>

          )}

        </label>



        <label className="form-field">

          <span>Starting Point *</span>

          <select

            name="startPoint"

            value={form.startPoint}

            onChange={handleChange}

          >

            <option value="">-- Select --</option>

            {START_POINTS.map((sp) => (

              <option key={sp} value={sp}>

                {sp}

              </option>

            ))}

          </select>

          {errors.startPoint && (

            <small className="form-error">{errors.startPoint}</small>

          )}

        </label>



        <label className="form-field">
          <span>Destination *</span>

          <select
            name="destination"
            value={form.destination}
            onChange={handleChange}
          >
            <option value="">-- Select Destination --</option>

            {DESTINATIONS.map((place) => (
              <option key={place} value={place}>
                {place}
              </option>
            ))}
          </select>

          {errors.destination && (
            <small className="form-error">{errors.destination}</small>
          )}
        </label>



        <label className="form-field form-field-wide">

          <span>Route *</span>

          <input

            type="text"

            name="route"

            value={form.route}

            onChange={handleChange}

            placeholder="e.g. Moshi > Bhosari > Vishrantwadi > Kalyani Nagar"

          />

          {errors.route && (

            <small className="form-error">{errors.route}</small>

          )}

        </label>



        {!todayMode && (

          <>

            <label className="form-field">

              <span>From Date *</span>

              <input

                type="date"

                name="fromDate"

                value={form.fromDate}

                onChange={handleChange}

              />

              {errors.fromDate && (

                <small className="form-error">{errors.fromDate}</small>

              )}

            </label>



            <label className="form-field">

              <span>Till Date *</span>

              <input

                type="date"

                name="tillDate"

                value={form.tillDate}

                onChange={handleChange}

              />

              {errors.tillDate && (

                <small className="form-error">{errors.tillDate}</small>

              )}

            </label>

          </>

        )}



        <label className="form-field">

          <span>Departure Time *</span>

          <input

            type="time"

            name="departureTime"

            value={form.departureTime}

            onChange={handleChange}

          />

          <small className="form-hint">24-hour format (HH:MM)</small>

          {errors.departureTime && (

            <small className="form-error">{errors.departureTime}</small>

          )}

        </label>



        <label className="form-field">

          <span>Available Seats *</span>

          <input

            type="number"

            name="availableSeats"

            min="1"

            max="6"

            value={form.availableSeats}

            onChange={handleChange}

          />

          {errors.availableSeats && (

            <small className="form-error">{errors.availableSeats}</small>

          )}

        </label>

      </div>



      {todayMode && (

        <p className="form-today-note">

          📅 This is a one-day offer for <strong>{form.fromDate}</strong> only.

        </p>

      )}



      <div className="form-actions">

        <button type="button" className="btn btn-secondary" onClick={handleReset}>

          Reset

        </button>

        <button type="submit" className="btn btn-primary">

          {todayMode ? "Publish today's offer" : "Add Offer"}

        </button>

      </div>

    </form>

  );

}



export default OfferForm;



