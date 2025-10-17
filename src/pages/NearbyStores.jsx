import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Badge, Button, Spinner, Carousel } from "react-bootstrap";

/**
 * NearbyStores component
 *
 * Props:
 *  - shops: optional array of shop objects (if not provided, component will attempt geolocation + fetch)
 *    shop object shape:
 *      {
 *        id: string|number,
 *        name: "Rohit's Mobiles",
 *        category: "Mobiles",
 *        rating: 4.5,
 *        reviews: 124,
 *        distanceKm: 1.2,          // optional
 *        verified: true,          // optional
 *        img: "https://...."
 *      }
 *
 * Usage:
 *  <NearbyStores shops={shopsArray} />
 *
 * Note: Install react-bootstrap & bootstrap CSS:
 *   npm i react-bootstrap bootstrap
 *   import 'bootstrap/dist/css/bootstrap.min.css' in your index.js
 */

const sampleShops = [
  {
    id: 1,
    name: "City Mobile Hub",
    category: "Mobiles",
    rating: 4.6,
    reviews: 210,
    distanceKm: 0.6,
    verified: true,
    img:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    name: "Fresh Basket",
    category: "Groceries",
    rating: 4.2,
    reviews: 98,
    distanceKm: 1.4,
    verified: true,
    img:
      "https://images.unsplash.com/photo-1586201375761-83865001e1a7?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Electro World",
    category: "Electronics",
    rating: 4.4,
    reviews: 76,
    distanceKm: 2.1,
    verified: false,
    img:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Fashion Point",
    category: "Fashion",
    rating: 4.0,
    reviews: 44,
    distanceKm: 0.9,
    verified: true,
    img:
      "https://images.unsplash.com/photo-1520975928393-5d8748d1f8d7?auto=format&fit=crop&w=800&q=60",
  },
];

function StarRating({ rating, max = 5 }) {
  // render full and half stars using Unicode — accessible with aria-label
  const fullStars = Math.floor(rating);
  const half = rating - fullStars >= 0.5;
  const empty = max - fullStars - (half ? 1 : 0);
  return (
    <span aria-label={`Rating ${rating} out of ${max}`} className="star-rating" role="img">
      {"★".repeat(fullStars)}
      {half ? "☆" : ""}
      {"☆".repeat(empty)}
      <style jsx>{`
        .star-rating { color: #ffb400; margin-right: 6px; font-size: 0.95rem; }
      `}</style>
    </span>
  );
}

export default function NearbyStores({ shops: shopsProp }) {
  const [shops, setShops] = useState(shopsProp ?? []);
  const [loading, setLoading] = useState(!shopsProp);
  const [error, setError] = useState(null);

  // Attempt geolocation + fetch only if shops not provided via props
  useEffect(() => {
    if (shopsProp) return;

    let mounted = true;
    async function loadNearby() {
      setLoading(true);
      setError(null);

      if (!navigator.geolocation) {
        setError("Geolocation not supported.");
        setShops(sampleShops);
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            // Replace this URL with your API endpoint that returns nearby shops
            // Example: GET /api/nearby-shops?lat=...&lng=...
            const url = `/api/nearby-shops?lat=${latitude}&lng=${longitude}`;
            const res = await fetch(url);
            if (!res.ok) throw new Error("Failed to fetch nearby shops");
            const json = await res.json();
            if (!mounted) return;
            // Expect json.shops or similar — adapt mapping to your backend
            setShops(json.shops && json.shops.length ? json.shops : sampleShops);
          } catch (e) {
            console.error("Nearby fetch error:", e);
            setError("Could not load nearby shops — showing sample data.");
            setShops(sampleShops);
          } finally {
            if (mounted) setLoading(false);
          }
        },
        (err) => {
          console.warn("Geolocation denied or failed:", err);
          setError("Location access denied — showing sample shops.");
          setShops(sampleShops);
          setLoading(false);
        },
        { timeout: 10000 }
      );

    }
    loadNearby();

    return () => {
      mounted = false;
    };
  }, [shopsProp]);

  if (loading) {
    return (
      <section style={{ padding: "2.5rem 0" }}>
        <Container>
          <div className="d-flex align-items-center gap-3">
            <Spinner animation="border" size="sm" />
            <span>Finding top shops near you…</span>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="nearby-stores-title" style={{ padding: "2.5rem 0" }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h3 id="nearby-stores-title" className="mb-0">Nearby Stores</h3>
            <p className="text-muted mb-0">Verified shops & top local stores around you</p>
          </div>
          {/* Optional: link to full list / map */}
          <Button variant="outline-primary" size="sm">See on map</Button>
        </div>

        {error && <div className="mb-3 text-warning small">{error}</div>}

        {/* Carousel for small screens */}
        <div className="d-md-none">
          <Carousel indicators={false}>
            {shops.map((s) => (
              <Carousel.Item key={s.id}>
                <ShopCard shop={s} />
              </Carousel.Item>
            ))}
          </Carousel>
        </div>

        {/* Grid for md+ */}
        <Row xs={1} sm={2} md={3} lg={4} className="g-4 d-none d-md-flex">
          {shops.map((shop) => (
            <Col key={shop.id}>
              <ShopCard shop={shop} />
            </Col>
          ))}
        </Row>
      </Container>

      <style>{`
        .shop-card {
          border-radius: 12px;
          overflow: hidden;
          transition: transform .22s ease, box-shadow .22s ease;
          height: 100%;
        }
        .shop-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(18, 38, 63, 0.08);
        }
        .shop-image {
          height: 170px;
          width: 100%;
          object-fit: cover;
          display: block;
        }
        .verified-badge {
          background: rgba(11, 112, 245, 0.12);
          color: #0b70f5;
          font-weight: 600;
          border-radius: 999px;
          padding: 4px 8px;
          font-size: 0.8rem;
        }
        @media (max-width: 575px) {
          .shop-image { height: 200px; }
        }
      `}</style>
    </section>
  );
}

/* Small presentational shop card used in both grid & carousel */
function ShopCard({ shop }) {
  const {
    id,
    name,
    category,
    rating = 0,
    reviews = 0,
    distanceKm,
    verified,
    img,
  } = shop;

  const handleView = () => {
    // Replace with your router navigation or filter action
    // Example with react-router: navigate(`/stores/${id}`)
    console.log("View products for", id);
    window.location.href = `/store/${id}`; // simple fallback
  };

  return (
    <Card className="shop-card h-100 border-0">
      <div style={{ position: "relative" }}>
        <Card.Img variant="top" src={img} alt={`${name} cover`} className="shop-image" />
        <div style={{ position: "absolute", left: 12, top: 12 }}>
          {verified && <Badge className="verified-badge">Verified</Badge>}
        </div>
        <div style={{ position: "absolute", right: 12, top: 12 }}>
          <Badge bg="light" text="dark">{category}</Badge>
        </div>
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title style={{ fontSize: "1.02rem", margin: 0 }}>{name}</Card.Title>
          <small className="text-muted">{distanceKm ? `${distanceKm} km` : ""}</small>
        </div>

        <div className="mb-2 d-flex align-items-center">
          <StarRating rating={rating} />
          <small className="text-muted">({reviews})</small>
        </div>

        <Card.Text className="text-muted mb-3" style={{ fontSize: "0.92rem" }}>
          Nearby store — check available products & today’s deals.
        </Card.Text>

        <div className="mt-auto d-flex gap-2">
          <Button onClick={handleView} variant="primary" size="sm" aria-label={`View products at ${name}`}>
            View Products
          </Button>
          <Button variant="outline-secondary" size="sm" onClick={() => alert("Open chat / call store")}>
            Call
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
