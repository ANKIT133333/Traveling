import React from "react";
import "./Newsletter.css";
import { Container, Row, Col } from "reactstrap";
import maleTourist from "../../assets/images/male-tourist.png";

const Newsletter = () => {
  return (
    <section className="newsletter">
      <Container>
        <Row className="align-items-center">
          <Col lg="6">
            <div className="newsletter_content">
              <h2>Subscribe to our newsletter</h2>

              <div className="newsletter_input">
                <input
                  type="email"
                  placeholder="Enter your email address"
                />
                <button className="btn newsletter_btn">
                  Subscribe
                </button>
              </div>

              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestias cupiditate a, recusandae harum rem nostrum
                doloremque delectus voluptas, qui illum doloribus tempore
                facere repudiandae eum possimus numquam laboriosam odio
                maiores.
              </p>
            </div>
          </Col>

          <Col lg="6">
            <div className="newsletter_img">
              <img src={maleTourist} alt="Tourist" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;