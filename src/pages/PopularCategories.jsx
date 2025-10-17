import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

// Usage:
// 1. npm install react-bootstrap bootstrap
// 2. import 'bootstrap/dist/css/bootstrap.min.css' in your root (e.g. index.js)// 3. import PopularCategories from './PopularCategories'
// 4. <PopularCategories />

const categories = [
  {
    id: 'mobiles',
    name: 'Mobiles',
    items: 124,
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'groceries',
    name: 'Groceries',
    items: 342,
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e1a7?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    items: 87,
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'fashion',
    name: 'Fashion',
    items: 210,
    img: 'https://images.unsplash.com/photo-1520975928393-5d8748d1f8d7?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'home',
    name: 'Home & Living',
    items: 58,
    img: 'https://images.unsplash.com/photo-1567016544006-09c33f0b8c94?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    items: 76,
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60',
  },
];

export default function PopularCategories() {
  return (
    <section style={{ padding: '3rem 0' }} aria-labelledby="popular-categories-title">
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 id="popular-categories-title" className="mb-0">Popular Categories</h2>
            <p className="text-muted mb-0">Trending near you — tap a category to explore nearby shops & deals.</p>
          </div>
          <Button variant="outline-primary" size="sm">View All</Button>
        </div>

        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {categories.map((cat) => (
            <Col key={cat.id}>
              <Card className="category-card h-100 border-0 shadow-sm">
                <div className="card-img-wrap">
                  <Card.Img src={cat.img} alt={cat.name} />
                  <div className="card-overlay">
                    <Badge pill bg="light" text="dark" className="mb-2">{cat.items} items</Badge>
                    <h5 className="card-title">{cat.name}</h5>
                    <Button size="sm" variant="light" className="explore-btn">Explore</Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Local styles for the component */}
      <style>{`
        .category-card { 
          overflow: hidden;
          border-radius: 12px;
          transition: transform .28s ease, box-shadow .28s ease;
        }

        .category-card:hover {
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 10px 30px rgba(20,20,50,0.08);
        }

        .card-img-wrap { 
          position: relative;
          height: 220px;
          display: block;
        }

        .card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(0.85);
          transition: transform .5s ease;
        }

        .category-card:hover .card-img-wrap img {
          transform: scale(1.06);
        }

        .card-overlay {
          position: absolute;
          left: 0;
          bottom: 0;
          right: 0;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: .5rem;
          backdrop-filter: blur(4px);
        }

        .card-title {
          color: white;
          margin: 0;
          font-weight: 700;
          text-shadow: 0 2px 8px rgba(0,0,0,0.45);
        }

        .explore-btn {
          align-self: start;
          font-weight: 600;
          background: rgba(255,255,255,0.9);
          border: none;
        }

        @media (max-width: 576px) {
          .card-img-wrap { height: 170px; }
        }
      `}</style>
    </section>
  );
}
