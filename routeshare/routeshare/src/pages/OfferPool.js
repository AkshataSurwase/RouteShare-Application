import OfferForm from "../components/Common/OfferForm";

import "./OfferPool.css";



function OfferPool() {

  return (

    <div className="page">

      <div className="page-header">

        <h2>Want to Offer Pool / Lift</h2>

        <p className="page-subtitle">

          Fill the form to publish your ride. It will appear under "Want to

          Avail Pool / Lift" for colleagues to book.

        </p>

      </div>



      <OfferForm />

    </div>

  );

}



export default OfferPool;
