import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/s1.jpg';
import img2 from '../assets/images/s2.jpg';
import img3 from '../assets/images/s3.jpg';
import img4 from '../assets/images/s4.jpg';
import img5 from '../assets/images/s5.jpg';
import img6 from '../assets/images/s6.jpg';
import img7 from '../assets/images/s7.jpg';
import img8 from '../assets/images/s8.jpg';
import img9 from '../assets/images/s9.jpg';
import img10 from '../assets/images/s10.jpg';
import img11 from '../assets/images/s11.jpg';
import img12 from '../assets/images/s12.jpg';

import img13 from '../assets/images/h7.jpg';
import img14 from '../assets/images/h8.avif';

function Shop() {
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

  
     
    <div className="container py-5">
      <div className="row align-items-center">

        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src={img13}
            alt="Workshop"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Our Workshop</h2>
          <p className="text-muted">
            Every book we restore is treated with patience and respect. Our workshop is equipped for
            traditional bookbinding, leather work, hand stitching, and archival paper repair.
          </p>

          <ul className="list-unstyled mt-3">
            <li> Leather and cloth bookbinding</li>
            <li> Spine repair and rebacking</li>
            <li>page restoration and reinforcement</li>
            <li> Custom journals and albums</li>
            <li> Personalization and gilding (on request)</li>
          </ul>

          <Link to="/contact">Book Restoration Request</Link>
        </div>

      </div>
    </div>
 

    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Workshop Gallery</h2>

      <div className="row g-4 justify-content-center">

        <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img1} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div>
 <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img2} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img3} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img4} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img5} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img6} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img7} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img8} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img9} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img10} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div>
         <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img11} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div> <div className="col-md-4">
          <div className="p-2" style={{ border: "5px solid #6b0d0d" }}>
            <img src={img12} alt="Book Restoration 1" className="img-fluid"/>
          </div>
        </div>
      </div>
    </div>
  

    <div className="container py-5">

      {/* ABOUT SECTION */}
      <div className="row mb-5 align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src={img14}
            alt="Book Restoration Work"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold mb-3">About Our Restoration Work</h2>
          <p className="text-muted">
            We specialize in the restoration and conservation of books ranging from personal
            family heirlooms to rare historical editions. Our aim is to preserve the
            original character of the book while strengthening it for continued use.
          </p>

          <p className="text-muted">
            Every project is handled using traditional hand-binding methods, archival materials,
            and a careful respect for the history and craftsmanship of each volume.
          </p>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <div>
        <h3 className="fw-bold mb-4 text-center">Restoration Services</h3>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Spine Repair & Rebinding</h5>
              <p className="text-muted small">
                Repairing damaged or detached spines using traditional sewing,
                backing, and re-covering techniques.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Leather & Cloth Rebinding</h5>
              <p className="text-muted small">
                Rebinding books in genuine leather or fine cloth with hand-tooled detailing if required.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Page Repair & Preservation</h5>
              <p className="text-muted small">
                Mending tears, reinforcing fragile paper, flattening warped pages,
                and restoring readability without altering authenticity.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Custom Archival Boxes</h5>
              <p className="text-muted small">
                Handcrafted protective cases to store and preserve rare or fragile books.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Binding Restoration</h5>
              <p className="text-muted small">
                Retaining original covers where possible while rebuilding strength internally.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 border rounded h-100 bg-white shadow-sm">
              <h5 className="fw-semibold mb-2">Gold Leaf & Foil Lettering</h5>
              <p className="text-muted small">
                Optional finishing details for a refined, classic, and historically accurate style.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  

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
  
  export default Shop;
  