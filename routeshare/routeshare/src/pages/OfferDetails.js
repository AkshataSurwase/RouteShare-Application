import { useState, useEffect } from "react";

import { useParams, Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


import BookingPopup from "../components/Common/BookingPopup";

import "./OfferDetails.css";

import axios from "axios";



function OfferDetails() {

  const { id } = useParams();

  const [offerBookings, setOfferBookings] = useState([]);

  const navigate = useNavigate();

  const { user } = useAuth();

  const [offer, setOffer] = useState(null);

  const [showPopup, setShowPopup] = useState(false);

  const [toast, setToast] = useState(null);


  const loadOffer = async () => {
    try {
      const res = await axios.get(
        `https://localhost:7278/api/OfferPool/${id}`
      );

      setOffer(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadBookings = async () => {
    try {
      const res = await axios.get(
        `https://localhost:7278/api/Bookings/offer/${id}`
      );

      setOfferBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadOffer();
    loadBookings();
  }, [id]);


  if (!offer) {

    return (

      <div className="page">

        <div className="page-header">

          <h2>Offer not found</h2>

          <p className="page-subtitle">

            The ride you are looking for no longer exists.

          </p>

        </div>

        <Link to="/avail" className="btn btn-primary">

          ← Back to available rides

        </Link>

      </div>

    );

  }




  const isOwner = offer.ownerId?.toLowerCase() === user.email.toLowerCase();

  const alreadyBooked = offerBookings.some(
    (b) => b.passengerUserId === user.id
  );



  const handleBookingSubmit = async (passenger) => {
    try {
      const booking = {
        offerId: offer.id,
        passengerUserId: user.id,
        passengerName: passenger.name,
        passengerContact: passenger.contact,
        passengerExtension: passenger.extension,
        destination: passenger.destination,
        status: "Confirmed",
        bookedAt: new Date().toISOString()
      };

      await axios.post("https://localhost:7278/api/Bookings", booking);

      await loadOffer();
      await loadBookings();

      setToast("Seat booked successfully");
      setShowPopup(false);

      setTimeout(() => {
        setToast(null);
        navigate("/my-bookings");
      }, 1000);

    } catch (err) {
      alert("Booking Failed");
    }
  };





  return (

    <div className="page">

      <div className="details-back">

        <button

          type="button"

          className="btn btn-secondary btn-sm"

          onClick={() => navigate(-1)}

        >

          ← Back

        </button>

      </div>



      <div className="page-header">

        <h2>Ride details</h2>

        <p className="page-subtitle">

          Full information about this offer, including who has booked so far.

        </p>

      </div>



      {toast && <div className="toast">{toast}</div>}



      <div className="details-grid">

        <section className="details-card details-main">

          <div className="details-row">

            <span className="details-label">Driver</span>

            <span className="details-value">{offer.name}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Extension</span>

            <span className="details-value">{offer.extension}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Contact</span>

            <span className="details-value">{offer.contact}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Email</span>

            <span className="details-value">{offer.ownerId}</span>

          </div>

        </section>



        <section className="details-card details-main">

          <div className="details-row">

            <span className="details-label">Start Point</span>

            <span className="details-value">{offer.startPoint}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Destination</span>

            <span className="details-value">{offer.destination}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Route</span>

            <span className="details-value">{offer.route}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Departure time</span>

            <span className="details-value">{offer.departureTime}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Active from</span>

            <span className="details-value">{offer.fromDate?.split("T")[0]}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Active till</span>

            <span className="details-value">{offer.tillDate?.split("T")[0]}</span>

          </div>

          <div className="details-row">

            <span className="details-label">Available seats</span>

            <span className="details-value">

              <span className="seat-count">{offer.availableSeats}</span>

            </span>

          </div>

        </section>

      </div>



      <div className="details-actions">

        {isOwner ? (

          <p className="details-note">This is your own offer.</p>

        ) : alreadyBooked ? (

          <p className="details-note">You have already booked a seat on this ride.</p>

        ) : offer.availableSeats > 0 ? (

          <button

            type="button"

            className="btn btn-primary"

            onClick={() => setShowPopup(true)}

          >

            🎫 Book a seat

          </button>

        ) : (

          <p className="details-note details-note-danger">

            No seats left on this ride.

          </p>

        )}

      </div>



      <section className="details-card details-passengers">

        <h3>Passengers ({offerBookings.length})</h3>

        {offerBookings.length === 0 ? (

          <p className="details-empty">

            No one has booked this ride yet — be the first!

          </p>

        ) : (

          <ul className="passenger-list">

            {offerBookings.map((b) => (

              <li key={b.id} className="passenger-row">

                <span className="passenger-avatar">
                  {b.passengerName.charAt(0).toUpperCase()}
                </span>

                <div className="passenger-info">
                  <span className="passenger-name">
                    {b.passengerName}
                  </span>

                  <span className="passenger-meta">
                    Ext. {b.passengerExtension} · {b.passengerContact}
                  </span>
                </div>

                <span className="status-badge status-confirmed">

                  {b.status}

                </span>

              </li>

            ))}

          </ul>

        )}

      </section>



      {showPopup && (

        <BookingPopup

          offer={offer}

          onSubmit={handleBookingSubmit}

          onCancel={() => setShowPopup(false)}

        />

      )}

    </div>

  );

}



export default OfferDetails;



