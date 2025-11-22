import "../pages/Hero.css";
import bg from "../assets/Doctor1.jpg";
import "../components/Navbar.css";

function Home() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${bg})` }}>
      <div className="overlay"></div>

      <div className="container">
        <div className="hero-content">
          

          <p className="small-title">STUDY TO,</p>

          <h3 className="big-title">
            "SAVE LIVES"
          </h3>

        </div>
      </div>
    </div>
  );
}

export default Home;
