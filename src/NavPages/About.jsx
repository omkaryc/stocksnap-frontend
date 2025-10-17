import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

export default function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4 fw-bold">About StockSnap</h2>
        <p className="text-center text-muted mb-5">
          StockSnap helps you find offline products nearby instantly, compare prices, 
          and support local stores.
        </p>

        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Instant Search</Card.Title>
                <Card.Text>
                  Quickly find local stores and products in your area without waiting for delivery.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Compare Prices</Card.Title>
                <Card.Text>
                  View prices from multiple local stores and get the best offline deals.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Support Local Business</Card.Title>
                <Card.Text>
                  Encourage your neighborhood shops by buying directly from them.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
