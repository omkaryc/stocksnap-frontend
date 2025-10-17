import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaSearch, FaMapMarkerAlt, FaMoneyBillWave, FaUsers } from "react-icons/fa";

export default function Services() {
  return (
    <section id="services" className="py-5">
      <Container>
        <h2 className="text-center mb-5 fw-bold">Our Services</h2>
        <Row className="g-4">
          <Col md={3} sm={6}>
            <Card className="text-center h-100 shadow-sm p-3">
              <FaSearch size={40} className="mb-3 text-primary"/>
              <Card.Title>Product Search</Card.Title>
              <Card.Text>
                Find any product in nearby stores instantly.
              </Card.Text>
            </Card>
          </Col>
          <Col md={3} sm={6}>
            <Card className="text-center h-100 shadow-sm p-3">
              <FaMapMarkerAlt size={40} className="mb-3 text-success"/>
              <Card.Title>Locate Stores</Card.Title>
              <Card.Text>
                See stores near you and get directions easily.
              </Card.Text>
            </Card>
          </Col>
          <Col md={3} sm={6}>
            <Card className="text-center h-100 shadow-sm p-3">
              <FaMoneyBillWave size={40} className="mb-3 text-warning"/>
              <Card.Title>Compare Prices</Card.Title>
              <Card.Text>
                Check the best prices across multiple stores.
              </Card.Text>
            </Card>
          </Col>
          <Col md={3} sm={6}>
            <Card className="text-center h-100 shadow-sm p-3">
              <FaUsers size={40} className="mb-3 text-danger"/>
              <Card.Title>Support Local Shops</Card.Title>
              <Card.Text>
                Promote local businesses in your community.
              </Card.Text>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
