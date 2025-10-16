import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
    <>
  {/* ========================= NAVBAR ========================= */}
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div className="container-fluid">
      <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
        <img
          src="https://cdn-icons-png.flaticon.com/128/17365/17365673.png"
          alt="Logo"
          width={35}
          height={35}
          className="me-2"
        />
        ABC Hair Saloon
      </a>
    </div>
  </nav>
  {/* ========================= CAROUSEL ========================= */}
  <div id="salonCarousel" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src="images/saloon.jpg" className="d-block w-100" alt="Professional men's haircut at ABC Hair Saloon in Bhikhowal" />
        <div className="carousel-caption d-flex flex-column justify-content-center h-100">
          <h1 className="display-6 fw-bold">Transform Your Look</h1>
          <p className="lead">Experience premium styling and grooming.</p>
        </div>
      </div>
      <div className="carousel-item">
        <img
          src="images/saloon2.jpg"
          className="d-block w-100"
          alt="Professional men's haircut and Beard Trim at ABC Hair Saloon in Bhikhowal"
        />
        <div className="carousel-caption d-flex flex-column justify-content-center h-100">
          <h1 className="display-6 fw-bold">
            Classic Cuts &amp; Modern Trends
          </h1>
          <p className="lead">We blend tradition with a touch of style.</p>
        </div>
      </div>
      <div className="carousel-item">
        <img src="images/saloon3.jpg" className="d-block w-100" alt="Professional men's haircut at ABC Hair Saloon in Bhikhowal" />
        <div className="carousel-caption d-flex flex-column justify-content-center h-100">
          <h1 className="display-6 fw-bold">Look Sharp, Feel Confident</h1>
          <p className="lead">Your style journey begins here.</p>
        </div>
      </div>
    </div>
  </div>
  {/* ========================= SERVICES SECTION ========================= */}
  <section className="py-5 bg-light text-center" id="services">
    <div className="container">
      <h2 className="fw-bold mb-4">Our Services &amp; Prices</h2>
      <div className="row g-4 justify-content-center">
        {/* Haircut Card */}
        <div className="col-10 col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-lg">
            <img
              src="images/haircut1.jpg"
              className="card-img-top"
              alt="Haircut"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold">Haircut</h5>
              <p className="card-text text-muted flex-grow-1">
                Professional men's haircut for all styles.
              </p>
              <h6 className="fw-bold text-success mb-3">₹50 - ₹100</h6>
            </div>
          </div>
        </div>
        {/* Beard Trim Card */}
        <div className="col-10 col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-lg">
            <img
              src="images/beared.jpg"
              className="card-img-top"
              alt="Beard Trim"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold">Beard Trim</h5>
              <p className="card-text text-muted flex-grow-1">
                Precision beard trimming and styling.
              </p>
              <h6 className="fw-bold text-success mb-3">₹40 - ₹80</h6>
            </div>
          </div>
        </div>
        {/* Hair Coloring Card */}
        <div className="col-10 col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-lg">
            <img
              src="images/babyhaircut.jpg"
              className="card-img-top"
              alt="High-quality baby haircut at ABC Hair Saloon in Bhikhowal"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold">Baby Hair Cut</h5>
              <p className="card-text text-muted flex-grow-1">
                High-quality baby haircut with premium care and gentle handling.
              </p>
              <h6 className="fw-bold text-success mb-3">₹40 - ₹70</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* ========================= FOOTER ========================= */}
  <footer className="bg-dark text-light py-4 text-center">
    <div className="container">
      <p className="mb-1">© 2025 Hair Saloon | All Rights Reserved</p>
      <p className="small mb-0">
        Follow us:
        <a href="#" className="text-light mx-1">
          <i className="bi bi-facebook" />
        </a>
        <a href="#" className="text-light mx-1">
          <i className="bi bi-instagram" />
        </a>
        <a href="#" className="text-light mx-1">
          <i className="bi bi-whatsapp" />
        </a>
      </p>
    </div>
  </footer>
</>

    </>
  );
}
