import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import icon1 from '../assets/images/h5.jpg';
import icon2 from '../assets/images/h6.avif';
import img1 from '../assets/images/h1.jpg';
import img2 from '../assets/images/h2.jpg';
import img3 from '../assets/images/h3.jpg';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'brown' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        BINDERY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Workshop</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919442482810" className="btn btn-success">
            📞 Call Us: +91 9442482810
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
  <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="false">

      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={img1} className="d-block w-100 img-fluid" alt="Slide 1" />
        </div>

        <div className="carousel-item">
          <img src={img2} className="d-block w-100 img-fluid" alt="Slide 2" />
        </div>

        <div className="carousel-item">
          <img src={img3} className="d-block w-100 img-fluid" alt="Slide 3" />
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
 <section className="bg-light py-5">
<p className="text-muted">We combine archival standards with the sensibilities of a craft bindery. Treatments are chosen to be reversible where possible and appropriate to the book's age, materials and use.</p>
<ul className="text-muted list-unstyled">
<li>Archival materials and adhesives</li>
<li>Minimal intervention where possible</li>
<li>Clear, written condition reports</li>
</ul>

<Col md={12} className="text-center">
<img src={icon1} alt="Handmade cover" className="img-fluid rounded shadow-sm" />
</Col>


</section>


{/* Testimonials */}
<section className="py-5">
<Container>
<Row className="text-center mb-4">
<Col>
<h4 className="fw-bold">What clients say</h4>
</Col>
</Row>


<Row className="g-4">
<Col md={6}>
<Card className="shadow-sm">
<Card.Body>
<Card.Text>“They restored my grandfather's travel journal with such care — the result is beautiful and robust.”</Card.Text>
<Card.Footer className="bg-transparent border-0 text-muted">— S. Iyer</Card.Footer>
</Card.Body>
</Card>
</Col>


<Col md={6}>
<Card className="shadow-sm">
<Card.Body>
<Card.Text>“Clear communication, fair pricing and excellent craft — highly recommended for heirloom books.”</Card.Text>
<Card.Footer className="bg-transparent border-0 text-muted">— M. Thompson</Card.Footer>
</Card.Body>
</Card>
</Col>
</Row>
</Container>
</section>

<section className="py-5 bg-white">
  <div className="container">
    <div className="row">
<Col md={6}><strong>Rebinding</strong><p>Hand-sewn text blocks with cloth or leather covers, made to last generations.</p></Col>
<Col md={6}><strong>Archival Care</strong><p>pH‑neutral materials and reversible treatments to preserve longevity.</p></Col>

    </div>
  </div>

</section>


<section className="py-5 bg-light">
<Container>
<Row className="mb-4 text-center">
<Col><h4 className="fw-bold">Frequently Asked Questions</h4></Col>
</Row>
<Row className="g-4 text-muted">
<Col md={6}><strong>How long does restoration take?</strong><p>Typical projects take 1–6 weeks depending on condition and complexity.</p></Col>
<Col md={6}><strong>Can any book be restored?</strong><p>Most can. We will evaluate condition before confirming treatment.</p></Col>
<Col md={6}><strong>Is pricing fixed?</strong><p>Pricing depends on materials and labor. Assessments include a clear written estimate.</p></Col>
<Col md={6}><strong>Do you accept shipped books?</strong><p>Yes. We provide safe packing guidelines upon request.</p></Col>
</Row>
</Container>
</section>


<section className="py-5 bg-white">
<Container>
<Row className="align-items-center">
<Col md={6}><h4 className="fw-bold">Our Workshop</h4><p className="text-muted">Every book is handled with patience and respect. We work using traditional tools—bone folders, linen thread, sewing frames—and methods passed through generations of binders.</p></Col>
<Col md={6}><img src={icon2} className="img-fluid rounded shadow-sm" /></Col>
</Row>
</Container>
</section>


<section className="py-5 bg-light">
<Container className="text-center">
<h4 className="fw-bold">How to Request a Quote</h4>
<p className="text-muted">Helpful steps to get started:</p>
<ol className="text-muted text-start d-inline-block">
<li>Send clear photos of the book: cover, spine, and a few inside pages.</li>
<li>Describe what you want repaired or preserved.</li>
<li>We respond with a restoration plan and estimate.</li>
</ol>
</Container>
</section>


<section className="py-5 bg-white">
<Container>
<Row className="mb-4 text-center"><Col><h4 className="fw-bold">Materials & Techniques</h4></Col></Row>
<Row className="g-4 text-muted text-center">
<Col md={4}>Japanese tissue repair</Col>
<Col md={4}>Hand‑sewn text blocks</Col>
<Col md={4}>Leather reconditioning</Col>
</Row>
</Container>
</section>
<section className="bg-light py-5">
<Container className="text-center">
<h5 className="fw-bold">Ready to restore a book?</h5>
<p className="text-muted">Request an assessment or ask a question — we’ll get back with a clear estimate.</p>
<Button href="/contact" variant="dark">Request an assessment</Button>
</Container>
</section> 
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               BINDERY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> BINDERY &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Home;
  