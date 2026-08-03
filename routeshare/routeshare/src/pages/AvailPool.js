import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { useAuth } from "../context/AuthContext";
import { START_POINTS } from "../data/poolData";
import BookingPopup from "../components/Common/BookingPopup";

import "./AvailPool.css";



const emptyFilters = {

  query: "",

  startPoint: "",

  destination: "",

  minSeats: "",

};



function AvailPool() {

  const { user } = useAuth();

  const [selectedOffer, setSelectedOffer] = useState(null);

  const [toast, setToast] = useState(null);

  const [filters, setFilters] = useState(emptyFilters);

  const [offers, setOffers] = useState([]);



  const handleFilterChange = (e) => {

    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  };
  useEffect(() => {
    loadOffers();
  }, []);



  const resetFilters = () => setFilters(emptyFilters);



  const visibleOffers = useMemo(() => {

    const query = filters.query.trim().toLowerCase();

    const destination = filters.destination.trim().toLowerCase();

    const minSeats = Number(filters.minSeats) || 0;



    return offers.filter((o) => {


      if (filters.startPoint && o.startPoint !== filters.startPoint) return false;

      if (destination && !o.destination.toLowerCase().includes(destination))

        return false;

      if (minSeats && o.availableSeats < minSeats) return false;

      if (query) {

        const haystack = [o.name, o.route, o.destination, o.startPoint, o.rideType || ""]

          .join(" ")

          .toLowerCase();

        if (!haystack.includes(query)) return false;

      }

      return true;

    });

  }, [offers, filters, user.email]);



  const filtersActive =

    filters.query ||

    filters.startPoint ||

    filters.destination ||

    filters.minSeats;



  const handleSeatClick = (e, offer) => {

    e.stopPropagation();

    setSelectedOffer(offer);

  };



  const handleBookingSubmit = async (passenger) => {
    try {

      const booking = {
        offerId: selectedOffer.id,
        passengerUserId: user.id, passengerName: passenger.name,
        passengerContact: passenger.contact,
        passengerExtension: passenger.extension,
        destination: passenger.destination,
        status: "Confirmed",
        bookedAt: new Date().toISOString()
      };


      await axios.post(
        "https://localhost:7278/api/Bookings",
        booking
      );

      alert("Ride Booked Successfully");

      setSelectedOffer(null);

      loadOffers();

    } catch (err) {
      alert("Booking Failed");
    }
  };


  const loadOffers = async () => {
    try {
      const res = await axios.get(
        "https://localhost:7278/api/OfferPool"
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const filteredOffers = res.data.filter((offer) => {
        const offerDate = new Date(offer.fromDate);
        offerDate.setHours(0, 0, 0, 0);

        return offerDate >= today;
      });

      setOffers(filteredOffers);
    } catch (err) {
      console.log(err);
    }
  };
  return (

    <div className="page">

      <div className="page-header">

        <h2>Want to Avail Pool / Lift</h2>

        <p className="page-subtitle">

          Click any green seat button to book a ride with a colleague, or click

          a row to view full details.

        </p>

      </div>



      <div className="filter-bar">

        <input

          type="search"

          name="query"

          value={filters.query}

          onChange={handleFilterChange}

          placeholder="🔍 Search by name, route, destination,ride type...."

          className="filter-input filter-search"

        />



        <select

          name="startPoint"

          value={filters.startPoint}

          onChange={handleFilterChange}

          className="filter-input"

        >

          <option value="">All start points</option>

          {START_POINTS.map((sp) => (

            <option key={sp} value={sp}>

              {sp}

            </option>

          ))}

        </select>



        <input

          type="text"

          name="destination"

          value={filters.destination}

          onChange={handleFilterChange}

          placeholder="Destination contains..."

          className="filter-input"

        />



        <input

          type="number"

          name="minSeats"

          min="1"

          max="6"

          value={filters.minSeats}

          onChange={handleFilterChange}

          placeholder="Min seats"

          className="filter-input filter-seats"

        />



        {filtersActive && (

          <button

            type="button"

            className="btn btn-secondary btn-sm"

            onClick={resetFilters}

          >

            Clear

          </button>

        )}

      </div>



      <p className="results-summary">

        Showing <strong>{visibleOffers.length}</strong>{" "}

        {visibleOffers.length === 1 ? "ride" : "rides"}

      </p>



      {toast && <div className="toast">{toast}</div>}



      <div className="table-wrapper">

        <table className="data-table">

          <thead>

            <tr>

              <th>Name</th>

              <th>Extension</th>

              <th>Destination</th>

              <th>Start Point</th>

              <th>Ride Type</th>

              <th>Route</th>

              <th>From Date</th>

              <th>Till Date</th>

              <th>Dep. Time</th>

              <th>Seats</th>

            </tr>

          </thead>

          <tbody>

            {visibleOffers.length === 0 && (

              <tr>

                <td colSpan="9" className="empty-row">

                  {filtersActive

                    ? "No rides match your filters."

                    : "No pool offers available right now."}

                </td>

              </tr>

            )}

            {visibleOffers.map((offer) => (

              <tr key={offer.id} className="clickable-row">

                <td>

                  <Link to={`/avail/${offer.id}`} className="row-link">

                    {offer.name}

                  </Link>

                </td>

                <td>{offer.extension}</td>

                <td>{offer.destination}</td>

                <td>{offer.startPoint}</td>

                <td>
                  {offer.rideType === "Today" ? (
                    <span className="ride-type today">
                      Today
                    </span>
                  ) : (
                    <span className="ride-type normal">
                      Offer Pool
                    </span>
                  )}
                </td>

                <td className="route-cell">{offer.route}</td>

                <td>
                  {offer.fromDate
                    ? new Date(offer.fromDate).toLocaleDateString("en-GB")
                    : ""}
                </td>

                <td>
                  {offer.tillDate
                    ? new Date(offer.tillDate).toLocaleDateString("en-GB")
                    : ""}
                </td>

                <td>{offer.departureTime} {offer?.departureTime > 12 ? ' PM' : ' AM'}</td>

                <td>

                  <div className="seat-buttons">

                    {offer.availableSeats > 0 ? (

                      Array.from({ length: offer.availableSeats }).map(

                        (_, idx) => (

                          <button

                            key={idx}

                            type="button"

                            className="seat-btn"

                            title="Book this seat"

                            onClick={(e) => handleSeatClick(e, offer)}

                          >

                            {idx + 1}

                          </button>

                        )

                      )

                    ) : (

                      <span className="seat-full">Full</span>

                    )}

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>



      {selectedOffer && (

        <BookingPopup

          offer={selectedOffer}

          onSubmit={handleBookingSubmit}

          onCancel={() => setSelectedOffer(null)}

        />

      )}

    </div>

  );

}



export default AvailPool;



