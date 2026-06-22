import React from "react";
import { Container, Row, Col } from "reactstrap";
import '../../style/footer.css'
import logo from "../../assets/images/logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <Row>

          {/* Logo + About */}
          <Col lg="3">
            <div className="footer_logo">
              <img src={logo} alt="logo" />
              <p>
                Traveling opens the door to creating unforgettable memories.
                Explore the world with us.
              </p>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg="3">
            <h5 className="footer_title color-white">Quick Links</h5>
            <ul className="footer_links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/tours">Tours</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </Col>

          {/* Support */}
          <Col lg="3">
            <h5 className="footer_title color-white">Support</h5>
            <ul className="footer_links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Contact */}
          <Col lg="3">
            <h5 className="footer_title color-white">Contact</h5>
            <ul className="footer_links">
              <li>Email: support@travel.com</li>
              <li>Phone: +91 9876543210</li>
              <li>Location: Delhi, India</li>
            </ul>
          </Col>

        </Row>

        <Row>
          <Col lg="12">
            <p className="copyright">
              © {year} Travel Website. All rights reserved.
            </p>
          </Col>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;