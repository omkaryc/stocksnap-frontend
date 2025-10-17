import React from "react";
import "./HeroSection.css";
import logo from "./logo.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        {/* Brand / Logo */}

        <a className="navbar-brand d-flex align-items-center " href="#">
          <img
            src={logo}
            alt="StockSnap logo"
            style={{ height: 52, width: "auto" }}
            className="me-2 ml-5 logo "
          />
          {/* <span className="fw-bold">StockSnap</span> */}
        </a>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#stocksnapNavbar"
          aria-controls="stocksnapNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="stocksnapNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ul">
            <li className="nav-item ml-5">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>

          {/* Right side buttons - stay on the right even inside collapse */}
          <div className="d-flex align-items-center logins">
            <button type="button" className="btn btn-outline-primary userbtn" >
              <Link className="user" to="/userlogin">
                User Login
              </Link>
            </button>

               <button type="button" className=" btn btn-outline-success userbtn">
              <Link className="user"  to="/shoplogin">
                Shop Login
              </Link>
            </button>

            {/* <button
              onClick={() =>
                (window.location.href = "http://localhost:8080/auth/customer")
              }
              className="btn btn-success m-3"
            >
              User Login
            </button> */}


            {/* <button className="btn btn-outline-primary me-2 " type="button">
              <a
                href="http://localhost:8080/oauth2/authorization/google"
                className=""
              >
                Shop Owner Login
              </a>
            </button> */}

            {/* <button className="btn btn-success" type="button">
              Shop Owner Login
            </button> */}
          </div>
        </div>
      </div>
    </nav>
  );
}
