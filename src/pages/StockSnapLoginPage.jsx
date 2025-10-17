import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import search from "../images/search.png";
import "../styles/loginpage.css"





export default function StockSnapLoginPage({ onGoogleLogin }) {
  // Default handler (if parent doesn't pass one)
  const handleGoogleLogin = () => {
    if (onGoogleLogin) return onGoogleLogin();
    // Example placeholder behavior: redirect to your backend Google OAuth route
    // window.location.href = '/auth/google';
    alert('Google login clicked — replace this with your auth flow (e.g. redirect to /auth/google)');
  };

  return (
    <Container fluid className="p-0" style={{ minHeight: '100vh' }}>
      <Row className="g-0" style={{ minHeight: '85vh' }}>
        {/* LEFT: Image section */}
        <Col
         
          className="d-flex align-items-center justify-content-center userimage"
          style={{
            // backgroundColor: '#f6f8fb',
            padding: '2rem'
           
          }}
        >
       
        </Col>

        {/* RIGHT: Login section */}
        <Col
          xs={12}
          md={5}
          lg={5}
          className="d-flex align-items-center justify-content-center "
          style={{ padding: '2rem' }}
        >
          <div style={{ width: '100%', maxWidth: 360 }}>
            <div className="text-center mb-4">
              <h2>User Login</h2>
              <p className="text-muted">Sign in with Google to continue to StockSnap</p>
            </div>

            {/* <Button
              onClick={handleGoogleLogin}
              className="w-100 d-flex align-items-center justify-content-center"
              style={{ gap: 12, padding: '0.6rem 1rem' }}
            >
               <span style={{ fontSize: 18 }}>🔵</span>
              <span style={{ fontWeight: 600 }}>Sign in with Google</span> 
               
            </Button> */}

             <button
              onClick={() =>
                (window.location.href = "http://localhost:8080/auth/customer")
              }
              className=" d-flex align-items-center justify-content-center userlogin"
              
            >
              {/* <img src="" alt="" /> */}
              <img src={search} alt="image not found" className="img-fluid" width="40px"/>
              <span style={{ fontWeight: 600 }}>Sign in with Google</span> 
            </button> 

            <div className="text-center mt-3 text-muted small">
              By continuing you agree to StockSnap's Terms and Privacy Policy.
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
