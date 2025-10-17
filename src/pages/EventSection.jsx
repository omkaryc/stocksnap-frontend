// EventSection.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../styles/EventSection.css"; // import your CSS

export default function EventSection() {
  return (
    <section className="event mt-5 mb-5">
      <Container>
        <Row className="align-items-center">
          {/* Left Column - Image */}
          <Col xl={6} lg={6} md={12} sm={12} className="colfirst">
            <div className="image1"></div> {/* Background image from CSS */}

            <div className="image2">
              <img
                src="https://omkarportfolio23.netlify.app/projects/business_website/Images/Illustrator/event.jpg"
                alt="Event"
                className="img-fluid"
              />
            </div>
          </Col>

          {/* Right Column - Content */}
          <Col xl={6} lg={6} md={12} sm={12} className="colsecond mt-5">
            <div className="content">
              <h3>EVENT</h3>
              <h4 className="col-xl-10"> <span>Connecting</span>  You to <span>Local Stores</span>  Instantly</h4>
              <p className="mb-4">
                StockSnap lets you search for products in nearby stores and compare prices instantly.

Support local businesses while saving time and money.Never wait for delivery—find offline products available today.

Easily set price alerts and get notified when deals match your budget.
              </p>
              {/* <Button className="btn mb-5">DISCOVER MORE</Button> */}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
