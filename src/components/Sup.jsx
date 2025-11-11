import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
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

  


      <Container className="py-4 mb-5">
        <Row className="text-center mb-5">
          <Col>
            <h1 className="display-6 fw-bold">Our Services</h1>
            <p className="text-muted">Hand binding, book repair, and restoration with archival standards.</p>
          </Col>
        </Row>

        <Row className="gy-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Book Restoration</Card.Title>
                <Card.Text className="text-muted">
                  Repair worn or damaged books while preserving original structure, materials, and character.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Rebinding</Card.Title>
                <Card.Text className="text-muted">
                  Replace damaged bindings with new cloth or leather covers while maintaining historical accuracy.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Family Bible Restoration</Card.Title>
                <Card.Text className="text-muted">
                  Gentle restoration for treasured heirlooms, preserving inscriptions, notes, and memory pages.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="gy-4 mt-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Custom Handbound Journals</Card.Title>
                <Card.Text className="text-muted">
                  Hand-sewn journals and sketchbooks with archival papers and personalized cover materials.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Archival Boxes & Slipcases</Card.Title>
                <Card.Text className="text-muted">
                  Custom-sized protective enclosures designed to safeguard delicate or valuable books.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Sewing & Page Repair</Card.Title>
                <Card.Text className="text-muted">
                  Resewing loose signatures, repairing torn pages, and reinforcing aging paper for longevity.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="text-center mt-5">
          <Col>
            <p className="text-muted small mb-1">Not sure what your book needs?</p>
            <a href="#contact" className="btn btn-dark px-4">Request a Book Assessment</a>
          </Col>
        </Row>
      </Container>
  
    
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="display-6 fw-bold">Help & Support</h1>
            <p className="text-muted">Find answers to common questions or reach out for assistance.</p>
          </Col>
        </Row>

        <Row className="g-4">
          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">How to Request a Restoration Quote</h5>
                <p className="text-muted">Send us photos of your book, note the damage, and explain what you would like preserved. We respond within 1-2 business days.</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">Shipping & Handling Guidance</h5>
                <p className="text-muted">We recommend bubble wrap, rigid cardboard backing, and insured tracked delivery to protect your book during shipping.</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">Turnaround Time</h5>
                <p className="text-muted">Most restorations take 2-6 weeks depending on complexity. Custom books may require additional time.</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">Contact Support</h5>
                <p className="text-muted mb-2">Email: <a href="mailto:hello@spineandleaf.com">hello@spineandleaf.com</a></p>
                <p className="text-muted mb-0">Phone: <a href="tel:+919442482810">+91 94424 82810</a></p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

  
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
  
  export default Sup;
  