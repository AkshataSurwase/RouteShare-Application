
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { useEffect, useState } from "react";
import axios from "axios";
import "./MyOffers.css";



function MyOffers() {

  const { user } = useAuth();

  const [offers, setOffers] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [draft, setDraft] = useState(null);

  useEffect(() => {
    loadMyOffers();
  }, []);

  const loadMyOffers = async () => {
    try {
      const res = await axios.get("https://localhost:7278/api/OfferPool");

      const myData = res.data.filter(
        (o) => o.ownerId?.toLowerCase() === user.email.toLowerCase()
      );

      setOffers(myData);

    } catch (err) {
      console.log(err);
    }
  };

  const myOffers = offers.filter(
    (o) =>
      o.ownerId &&
      user &&
      o.ownerId.toLowerCase() === user.email.toLowerCase()
  );



  const startEdit = (offer) => {

    setEditingId(offer.id);

    setDraft({ ...offer });

  };



  const cancelEdit = () => {

    setEditingId(null);

    setDraft(null);

  };



  const handleDraftChange = (e) => {

    const { name, value } = e.target;

    setDraft((prev) => ({

      ...prev,

      [name]: name === "availableSeats" ? Number(value) : value,

    }));

  };



  const saveEdit = async () => {
    try {

      await axios.put(
        `https://localhost:7278/api/OfferPool/${editingId}`,
        draft
      );

      loadMyOffers();
      cancelEdit();

    } catch (err) {
      console.log(err);
    }
  };



  const handleDelete = async (id) => {

    if (!window.confirm("Delete this offer?")) return;

    try {

      await axios.delete(
        `https://localhost:7278/api/OfferPool/${id}`
      );

      loadMyOffers();

    } catch (err) {
      console.log(err);
    }
  };



  return (

    <div className="page">

      <div className="page-header">

        <h2>My Pool / Lift Offers</h2>

        <p className="page-subtitle">Manage the rides you have published.</p>

      </div>



      {myOffers.length === 0 ? (

        <div className="empty-state">

          <p className="empty-text">You have not posted any offer yet.</p>

          <Link to="/offer" className="btn btn-primary">

            + Add an offer

          </Link>

        </div>

      ) : (

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>

                <th>Name</th>

                <th>Extension</th>

                <th>Destination</th>

                <th>Start Point</th>

                <th>Route</th>

                <th>From Date</th>

                <th>Till Date</th>

                <th>Dep. Time</th>

                <th>Seats</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {myOffers.map((offer) => {

                const isEditing = editingId === offer.id;

                const row = isEditing ? draft : offer;



                return (

                  <tr key={offer.id} className={isEditing ? "row-editing" : ""}>

                    <td>

                      {isEditing ? (

                        <input

                          name="name"

                          value={row.name}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.name

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          name="extension"

                          value={row.extension}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.extension

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          name="destination"

                          value={row.destination}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.destination

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          name="startPoint"

                          value={row.startPoint}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.startPoint

                      )}

                    </td>

                    <td className="route-cell">

                      {isEditing ? (

                        <input

                          name="route"

                          value={row.route}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.route

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          type="date"

                          name="fromDate"

                          value={row.fromDate ? row.fromDate.split("T")[0] : ""}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.fromDate ? row.fromDate.split("T")[0] : ""

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          type="date"

                          name="tillDate"

                          value={row.tillDate ? row.tillDate.split("T")[0] : ""}

                          onChange={handleDraftChange}

                        />

                      ) : (

                        row.tillDate ? row.fromDate.split("T")[0] : ""

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          type="time"

                          name="departureTime"

                          value={row.departureTime}

                          onChange={handleDraftChange}

                        />

                      ) : (
                        new Date(`1970-01-01T${row.departureTime}`).toLocaleTimeString(
                          "en-US",
                          {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true,
                          }
                        )
                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <input

                          type="number"

                          name="availableSeats"

                          min="0"

                          max="6"

                          value={row.availableSeats}

                          onChange={handleDraftChange}

                          className="seats-input"

                        />

                      ) : (

                        row.availableSeats

                      )}

                    </td>

                    <td>

                      {isEditing ? (

                        <div className="row-actions">

                          <button

                            type="button"

                            className="btn btn-primary btn-sm"

                            onClick={saveEdit}

                          >

                            Save

                          </button>

                          <button

                            type="button"

                            className="btn btn-secondary btn-sm"

                            onClick={cancelEdit}

                          >

                            Cancel

                          </button>

                        </div>

                      ) : (

                        <div className="row-actions">

                          <button

                            type="button"

                            className="btn btn-secondary btn-sm"

                            onClick={() => startEdit(offer)}

                          >

                            Edit

                          </button>

                          <button

                            type="button"

                            className="btn btn-danger btn-sm"

                            onClick={() => handleDelete(offer.id)}

                          >

                            Delete

                          </button>

                        </div>

                      )}

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}



export default MyOffers;



