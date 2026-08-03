import Accordion from "../components/Common/Accordion";



const FAQ_ITEMS = [

  {

    question: "How do I book a ride?",

    answer:

      "Open the 'Want to Avail Pool / Lift' page, find a route that suits you, and click any green seat button. Fill in your details in the popup and submit. The driver will see your booking and contact you.",

  },

  {

    question: "How do I offer a lift to colleagues?",

    answer:

      "Open 'Want to Offer Pool / Lift', fill in your route, dates, time, and how many seats are free. Click 'Add Offer' and your ride appears in the Avail list immediately.",

  },

  {

    question: "Is payment safe? How is money exchanged?",

    answer:

      "This app does not process payments. The driver and passenger agree on a fair contribution offline — usually fuel + parking split among riders. We recommend small amounts like ₹50–₹150 per trip depending on distance.",

  },

  {

    question: "What if I need to cancel a booking?",

    answer:

      "Go to 'My Bookings', find the ride, and click 'Cancel'. The seat goes back to the driver's available pool and other colleagues can book it.",

  },

  {

    question: "Can I edit an offer after publishing it?",

    answer:

      "Yes — open 'My Pool / Lift Offers', click 'Edit' on the row, change what you need, and click 'Save'. You can also delete an offer entirely from the same page.",

  },

  {

    question: "Who can see my contact number?",

    answer:

      "Only colleagues who book your ride (or whose ride you book) can see your contact. The number is shown on the offer details page so both sides can coordinate the pickup.",

  },

  {

    question: "What does 'Offer for Today' mean?",

    answer:

      "It is a shortcut to publish a one-day offer without filling in From / Till dates manually. Both fields default to today's date and you only need to enter your route, time, and seats.",

  },

  {

    question: "Is the app safe to use?",

    answer:

      "Only employees with company email accounts can sign up. Every offer shows the driver's name and extension, so you always know who is giving you the lift — unlike random cab services.",

  },

];



function Help() {

  return (

    <div className="page">

      <div className="page-header">

        <h2>Help & FAQ</h2>

        <p className="page-subtitle">

          Answers to the most common questions. Click any item to expand.

        </p>

      </div>



      <Accordion items={FAQ_ITEMS} />

    </div>

  );

}



export default Help;


