import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
// import "./TicketSection.css"; 
import "../styles/EventSection.css"; 


const TicketSection = () => {
  return (
    <div className="ticket mt-5  p-5">
      <Container>
        <Row className="align-items-center d-flex justify-content-center">
          <Col xl={7} lg={7} md={12} className="colfirst">
            <div className="content">
              <p>Unlock Best Prices Before Everyone Else</p>
              <h4>
        Find the best <span>offline deals</span>  near you and <span>compare prices</span>  across stores instantly
              </h4>
              <Button className="btn mt-4">GET TICKET</Button>
            </div>
          </Col>

          <Col xl={4} lg={4} className="colsecond d-xl-flex d-lg-flex d-md-none d-none">
            <div className="image">
              <img
                src="https://demo.gethugothemes.com/vixcon/site/images/banner/rev-slider-09.png"
                alt="Image Not Found"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TicketSection;
