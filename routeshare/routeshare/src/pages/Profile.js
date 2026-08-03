import { useState } from "react";

import { useAuth } from "../context/AuthContext";

import { START_POINTS } from "../data/poolData";

import "./Profile.css";



function Profile() {

  const { user, updateProfile } = useAuth();

  const [form, setForm] = useState({

    name: user.name || "",

    contact: user.contact || "",

    extension: user.extension || "",

    defaultStartPoint: user.defaultStartPoint || "",

  });

  const [errors, setErrors] = useState({});

  const [saved, setSaved] = useState(false);



  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({ ...prev, [name]: undefined }));

    setSaved(false);

  };



  const validate = () => {

    const next = {};

    if (!form.name.trim()) next.name = "Required";

    if (form.contact && !/^\d{10}$/.test(form.contact.trim()))

      next.contact = "Enter a valid 10-digit number";

    setErrors(next);

    return Object.keys(next).length === 0;

  };



  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validate()) return;

    updateProfile(form);

    setSaved(true);

    setTimeout(() => setSaved(false), 2500);

  };



  return (

    <div className="page">

      <div className="page-header">

        <h2>My Profile</h2>

        <p className="page-subtitle">

          Manage your contact details. They will be used to pre-fill forms when

          you book or offer a ride.

        </p>

      </div>



      <div className="profile-grid">

        <section className="profile-card profile-avatar-card">

          <div className="profile-avatar">

            {form.name.trim().charAt(0).toUpperCase() ||

              user.email.charAt(0).toUpperCase()}

          </div>

          <p className="profile-name">{form.name.trim() || "Anonymous"}</p>

          <p className="profile-email">{user.email}</p>

        </section>



        <section className="profile-card profile-form-card">

          {saved && <div className="toast">Profile updated</div>}



          <form className="profile-form" onSubmit={handleSubmit} noValidate>

            <label className="form-field">

              <span>Email</span>

              <input type="email" value={user.email} disabled />

              <small className="form-hint">Email is used as your login ID and cannot be changed.</small>

            </label>



            <label className="form-field">

              <span>Full name *</span>

              <input

                type="text"

                name="name"

                value={form.name}

                onChange={handleChange}

              />

              {errors.name && <small className="form-error">{errors.name}</small>}

            </label>



            <label className="form-field">

              <span>Contact</span>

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

              <span>Extension</span>

              <input

                type="text"

                name="extension"

                value={form.extension}

                onChange={handleChange}

                placeholder="Office extension"

              />

            </label>



            <label className="form-field">

              <span>Default starting point</span>

              <select

                name="defaultStartPoint"

                value={form.defaultStartPoint}

                onChange={handleChange}

              >

                <option value="">-- None --</option>

                {START_POINTS.map((sp) => (

                  <option key={sp} value={sp}>

                    {sp}

                  </option>

                ))}

              </select>

              <small className="form-hint">

                Used to pre-fill the "Starting Point" when you offer a ride.

              </small>

            </label>



            <div className="form-actions">

              <button type="submit" className="btn btn-primary">

                Save changes

              </button>

            </div>

          </form>

        </section>

      </div>

    </div>

  );

}



export default Profile;



