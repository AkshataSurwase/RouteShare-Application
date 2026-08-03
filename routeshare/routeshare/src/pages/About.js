import "./About.css";



const APP_VERSION = "0.1.0";



function About() {

  return (

    <div className="page">

      <div className="page-header">

        <h2>About</h2>

        <p className="page-subtitle">

          A small office ride-sharing app built as a React learning project.

        </p>

      </div>



      <div className="about-grid">

        <section className="about-card">

          <h3>What is this?</h3>

          <p>

            Office Ride Sharing is a simple platform that lets colleagues from

            the same company share rides to and from work. It cuts daily

            commuting cost, saves time compared to public transport, and

            adds the safety of travelling with a known co-worker.

          </p>

        </section>



        <section className="about-card">

          <h3>How does it work?</h3>

          <ol>

            <li>Drivers post offers from <strong>Offer Pool / Lift</strong>.</li>

            <li>Passengers browse offers under <strong>Avail Pool / Lift</strong>.</li>

            <li>One click on a green seat button confirms a booking.</li>

            <li>The driver gets contact details; they coordinate directly.</li>

          </ol>

        </section>



        <section className="about-card">

          <h3>Tech stack</h3>

          <ul>

            <li><strong>React 19</strong> — UI library</li>

            <li><strong>React Router v7</strong> — client-side routing</li>

            <li><strong>Context API</strong> — global state for auth + pool</li>

            <li><strong>localStorage</strong> — session persistence</li>

            <li>Plain CSS — co-located per component</li>

          </ul>

        </section>



        <section className="about-card">

          <h3>Contact</h3>

          <p>

            Built by <strong></strong>

            <br />

            Version <code>{APP_VERSION}</code>

          </p>

        </section>

      </div>

    </div>

  );

}



export default About;



