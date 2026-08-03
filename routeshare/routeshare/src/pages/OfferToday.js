import OfferForm from "../components/Common/OfferForm";
import "./OfferPool.css";

function OfferToday() {
  return (
    <div className="page">
      <div className="page-header">
        <h2>Offer for Today</h2>
        <p className="page-subtitle">
          Quick shortcut to publish a one-day ride. The From / Till dates are
          pre-set to today, so you only need to enter your route, time, and seats.
        </p>
      </div>

      <OfferForm todayMode />
    </div>
  );
}

export default OfferToday;