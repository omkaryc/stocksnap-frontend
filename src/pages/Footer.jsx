// Footer.jsx
import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";

/**
 * Footer component for StockSnap
 *
 * Usage:
 *  - npm i react-bootstrap bootstrap
 *  - import 'bootstrap/dist/css/bootstrap.min.css' in index.js
 *  - import Footer from './Footer'
 *  - <Footer />
 */

export default function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Replace with real subscription call
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setMsg({ type: "error", text: "Please enter a valid email." });
      return;
    }
    setMsg({ type: "success", text: "Subscribed! We'll send deals to your inbox." });
    setEmail("");
    // TODO: call your API: fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({email}) })
  };

  return (
    <footer aria-labelledby="footer-heading" className="bg-light" style={{ paddingTop: "2.5rem", paddingBottom: "2rem", marginTop: "3rem" }}>
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <div className="d-flex align-items-start gap-3">
              <div
                aria-hidden="true"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#0b70f5",
                  color: "white",
                  fontWeight: 700,
                  fontSize: 20,
                }}
              >
                SS
              </div>
              <div>
                <h5 id="footer-heading" className="mb-1">StockSnap</h5>
                <p className="text-muted small mb-0">
                  Search local stores, compare offline prices, and support nearby businesses — quickly.
                </p>
                <div className="mt-3 d-flex gap-2">
                  <a href="/download" className="btn btn-outline-primary btn-sm" aria-label="Download StockSnap app">Download App</a>
                  <a href="/stores" className="btn btn-outline-secondary btn-sm" aria-label="View stores">Find Stores</a>
                </div>
              </div>
            </div>
          </Col>

          <Col md={2}>
            <h6>Explore</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-decoration-none text-dark">Home</a></li>
              <li><a href="/categories" className="text-decoration-none text-dark">Categories</a></li>
              <li><a href="/deals" className="text-decoration-none text-dark">Deals</a></li>
              <li><a href="/stores" className="text-decoration-none text-dark">Stores</a></li>
            </ul>
          </Col>

          <Col md={3}>
            <h6>Support</h6>
            <ul className="list-unstyled small">
              <li><a href="/faq" className="text-decoration-none text-dark">FAQ</a></li>
              <li><a href="/help" className="text-decoration-none text-dark">Help Center</a></li>
              <li><a href="/contact" className="text-decoration-none text-dark">Contact Us</a></li>
              <li><a href="/partners" className="text-decoration-none text-dark">Partner with us</a></li>
            </ul>
          </Col>

          <Col md={3}>
            <h6>Get deals & updates</h6>
            <Form onSubmit={handleSubscribe} className="mt-2" aria-label="Subscribe to newsletter">
              <InputGroup>
                <Form.Control
                  placeholder="Your email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setMsg(null); }}
                  required
                />
                <Button variant="primary" type="submit" aria-label="Subscribe">Subscribe</Button>
              </InputGroup>
            </Form>
            {msg && (
              <div className={`mt-2 small ${msg.type === "success" ? "text-success" : "text-danger"}`} role="status">
                {msg.text}
              </div>
            )}

            <div className="mt-3">
              <div className="small mb-1">Follow us</div>
              <div className="d-flex gap-2">
                <SocialIcon href="https://facebook.com" label="Facebook" svg={facebookSvg} />
                <SocialIcon href="https://twitter.com" label="Twitter" svg={twitterSvg} />
                <SocialIcon href="https://instagram.com" label="Instagram" svg={instagramSvg} />
                <SocialIcon href="https://linkedin.com" label="LinkedIn" svg={linkedinSvg} />
              </div>
            </div>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row className="align-items-center">
          <Col md={6}>
            <small className="text-muted">© {new Date().getFullYear()} StockSnap — All rights reserved.</small>
          </Col>
          <Col md={6} className="text-md-end">
            <small className="text-muted">Made with ❤️ for local businesses</small>
          </Col>
        </Row>
      </Container>

      {/* Local styles */}
      <style>{`
        footer a { color: inherit; }
        footer a:hover { text-decoration: underline; }
      `}</style>
    </footer>
  );
}

/* Small presentational social icon component */
function SocialIcon({ href, label, svg }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{ display: "inline-flex", alignItems: "center" }}>
      <span style={{ width: 34, height: 34, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 8, background: "#fff", boxShadow: "0 2px 6px rgba(16,24,40,0.04)" }}>
        <span dangerouslySetInnerHTML={{ __html: svg }} />
      </span>
    </a>
  );
}

/* Minimal SVG icons (kept small & inline so you don't need extra libs) */
const facebookSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#1877F2" d="M22 12.073C22 6.48 17.523 2 11.93 2 6.338 2 2 6.48 2 12.073c0 4.99 3.657 9.128 8.438 9.923v-7.02H8.047v-2.9h2.39V9.412c0-2.36 1.404-3.66 3.555-3.66 1.03 0 2.107.184 2.107.184v2.317h-1.185c-1.169 0-1.533.726-1.533 1.47v1.778h2.604l-.416 2.9h-2.188V22C18.343 21.2 22 17.063 22 12.073z"/></svg>`;
const twitterSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#1DA1F2" d="M22 5.92c-.63.28-1.3.46-2.01.54.72-.43 1.27-1.12 1.53-1.94-.67.4-1.42.7-2.22.86C18.23 4.72 17.33 4 16.2 4c-1.66 0-3 1.35-3 3 0 .24.03.48.08.7C10.69 7.64 8.07 6.16 6.33 4c-.27.47-.42 1.02-.42 1.6 0 1.1.56 2.07 1.42 2.64-.52-.02-1.01-.16-1.44-.4v.04c0 1.54 1.1 2.83 2.56 3.13-.27.07-.55.11-.84.11-.21 0-.41-.02-.61-.06.41 1.28 1.59 2.21 2.99 2.24-1.1.86-2.5 1.37-4.02 1.37-.26 0-.52-.01-.78-.04 1.53.98 3.34 1.55 5.29 1.55 6.36 0 9.85-5.26 9.85-9.83 0-.15 0-.3-.01-.45.68-.5 1.27-1.12 1.73-1.83-.63.28-1.3.49-2 .58.71-.44 1.25-1.12 1.51-1.94z"/></svg>`;
const instagramSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#E1306C" d="M7 2h10c2.76 0 5 2.24 5 5v10c0 2.76-2.24 5-5 5H7c-2.76 0-5-2.24-5-5V7c0-2.76 2.24-5 5-5zm5 6.2A4.8 4.8 0 1016.8 13 4.8 4.8 0 0012 8.2zM18.4 6.2a1.12 1.12 0 11-1.12-1.12A1.12 1.12 0 0118.4 6.2z"/></svg>`;
const linkedinSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#0A66C2" d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.7 18H6.2V10.5h2.5V18zM7.5 9.3c-.8 0-1.3-.6-1.3-1.3 0-.8.6-1.3 1.3-1.3s1.3.6 1.3 1.3c0 .7-.6 1.3-1.3 1.3zM18 18h-2.5v-3.6c0-.9 0-2-1.3-2s-1.5 1-1.5 1v4.6H10.1V10.5h2.4v1h.03c.3-.6 1.1-1.3 2.2-1.3 2.4 0 2.9 1.5 2.9 3.5V18z"/></svg>`;
