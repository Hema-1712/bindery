import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Image } from 'react-bootstrap';
import icon1 from '../assets/images/a.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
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

  


      {/* Page wrapper */}
      <Container className="py-4">
        {/* Hero */}
        <Row className="align-items-center gy-4 mb-5">
          <Col md={6}>
            <h1 className="display-5 fw-bold">About  Bindery</h1>
            <p className="lead text-muted">
              We bring books back to life. Spine & Leaf is a small, specialist bindery dedicated to the craft of
              hand-binding, conservation, and restoration. We combine time-honoured techniques with carefully
              selected modern materials to stabilise, restore and beautify books so they can be used and loved for
              generations.
            </p>
            <div className="d-flex gap-2 mt-3">
              <Link to="/service" className='btn btn-dark'>Our services</Link>
              <Link to="/contact" className='btn btn-outline-secondary'>Contact us</Link>
            </div>
          </Col>

          <Col md={6} className="text-center">
            <Image
              src={icon1}
              alt="Craftsman binding a book"
              fluid
              rounded
              className="shadow-sm"
            />
          </Col>
        </Row>

        {/* Why we exist */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="h-100 border-0">
              <Card.Body>
                <Card.Title>Craft & Care</Card.Title>
                <Card.Text className="text-muted">Hand techniques, gentle materials, attention to history.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-0">
              <Card.Body>
                <Card.Title>Conservation</Card.Title>
                <Card.Text className="text-muted">Stabilisation and archival treatments for long-term preservation.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-0">
              <Card.Body>
                <Card.Title>Restoration</Card.Title>
                <Card.Text className="text-muted">Sympathetic repairs that respect original materials and design.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Team & process */}
        <Row className="align-items-center gy-4 mb-5">
          <Col md={6}>
            <h2 className="h4">Our process</h2>
            <ol className="ps-3">
              <li className="mb-2"><strong>Assessment:</strong> Condition report and treatment recommendation.</li>
              <li className="mb-2"><strong>Stabilisation:</strong> Surface cleaning, repair of tears and loose sewing.</li>
              <li className="mb-2"><strong>Repair & Rebind:</strong> Rebacking, resewing, new endpapers or custom cases.</li>
              <li><strong>Finish:</strong> Cosmetic restoration, tooling, and protective coatings where appropriate.</li>
            </ol>
          </Col>
          <Col md={6}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <Card.Title>Meet the binder</Card.Title>
                <Card.Text className="text-muted">Led by a conservator trained in historical bindings, our small team balances craft, archival standards and clear communication — we explain each treatment and budget up front.</Card.Text>
                <div className="d-flex justify-content-end">
                  <Button href="#team" variant="outline-dark">Team & qualifications</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Testimonials / footer CTA */}
        <Row className="gy-4">
          <Col md={8}>
            <blockquote className="blockquote p-4 bg-white rounded shadow-sm">
              <p className="mb-0">"They saved my grandmother's family Bible — delicate, thoughtful, and beautifully restored."</p>
              <footer className="blockquote-footer mt-2">A. Patel</footer>
            </blockquote>
          </Col>
          <Col md={4} className="d-flex align-items-center">
            <div>
              <h5 className="mb-2">Ready to restore a book?</h5>
              <p className="text-muted small mb-2">Request a free assessment and estimate.</p>
              <Button href="#contact" variant="dark">Request an assessment</Button>
            </div>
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
  
  export default About;
  