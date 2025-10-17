import React from "react";
import './HeroSection.css';
import heroImage from './hero.png';
const LoginPage = () => {
  return <>
 
    {/* <div className="container mt-5 text-center">
      <h1>Welcome to shop onwer</h1>
      <p>Please sign in with Google to continue</p>
      <a
        href="http://localhost:8080/oauth2/authorization/google"
        className="btn btn-primary"
      >
        Sign in with Google
      </a>
    </div>





<button onClick={() => window.location.href = "http://localhost:8080/auth/customer"} className="btn btn-secondary">
  Login as Customer (Google)
</button> */}

    

    <div className=" hero-section ">
  <div className="row g-0 h-100">
    {/* Left Content */}
    <div className="col-lg-4 d-flex flex-column justify-content-center p-5 bg-white col1">
      <div className="content">

     
      <h1 className="display-4 fw-bold mb-3">
        Find Offline Products Nearby
      </h1>
        <div className="input-group shadow search overflow-hidden mt-4" style={{ maxWidth: "450px" }}>
        <input
          type="text"
          className="form-control border-0 ps-3"
          placeholder="Search for products or stores..."
        />
        <button className="btn btn-primary px-4">
          <span role="img" aria-label="search">🔍</span>
        </button>
      </div>
      <p className="lead text-muted mb-4 mt-4">
        Search local stores and discover the best deals instantly.
      </p>

    
       </div>
    </div>

    {/* Right Image */}
    <div className="col-lg-8 background-overlay">
      {/* <img
        src={heroImage}
        alt="Local store illustration"
        className="img-fluid w-100 h-100 object-fit-cover"
      /> */}
    </div>
  </div>
</div>


   </>
};

export default LoginPage;
