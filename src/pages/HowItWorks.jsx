import React from "react";
import "../styles/EventSection.css"; 
export default function HowItWorks() {
  return (
    <section className="py-5  mt-5" id="how-it-works">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="h1 fw-bold ">How StockSnap Works</h2>
          <p className="text-muted mb-0">Find offline products near you in a few simple steps.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Step 1 */}
          <div className="col-12 col-md-6 col-lg-3 ">
            <div className="card h-100 shadow-sm border-0 ">
              <div className="card-body text-center px-4 py-5 mcontent">
                <div className="icon-wrapper mb-3 mx-auto d-inline-flex align-items-center justify-content-center" style={{width:72, height:72, borderRadius:18, background:'#ffffff'}}>
                  {/* Magnifier / Search SVG */}
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M21 21l-4.35-4.35" stroke="#0d6efd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="11" cy="11" r="6" stroke="#0d6efd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h5 className="card-title mt-2 fs-4 fw-bold">Search</h5>
                <p className="card-text text-muted">Type the product you need — name, brand, or model. Use filters to narrow results.</p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center px-4 py-5 mcontent">
                <div className="icon-wrapper mb-3 mx-auto d-inline-flex align-items-center justify-content-center" style={{width:72, height:72, borderRadius:18, background:'#ffffff'}}>
                  {/* Location pin SVG */}
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M12 21s7-4.686 7-10a7 7 0 10-14 0c0 5.314 7 10 7 10z" stroke="#198754" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="11" r="2.5" fill="#198754"/>
                  </svg>
                </div>
                <h5 className="card-title mt-2 fs-4 fw-bold">Locate Store</h5>
                <p className="card-text text-muted">See nearby stores that have the item in stock with distance and opening hours.</p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center px-4 py-5 mcontent">
                <div className="icon-wrapper mb-3 mx-auto d-inline-flex align-items-center justify-content-center" style={{width:72, height:72, borderRadius:18, background:'#ffffff'}}>
                  {/* Price tag SVG */}
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M21 11L13 3 3 13l8 8 10-10z" stroke="#fd7e14" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="16.5" cy="8.5" r="1" fill="#fd7e14"/>
                  </svg>
                </div>
                <h5 className="card-title mt-2 fs-4 fw-bold">Compare Prices</h5>
                <p className="card-text text-muted">Compare prices across nearby stores to choose the best deal and save time.</p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center px-4 py-5 mcontent">
                <div className="icon-wrapper mb-3 mx-auto d-inline-flex align-items-center justify-content-center" style={{width:72, height:72, borderRadius:18, background:'#ffffff'}}>
                  {/* Check / Buy SVG */}
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M20 6H9l-1 9a2 2 0 002 2h7a2 2 0 002-2l1-7H9" stroke="#0dcaf0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 6h.01" stroke="#0dcaf0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h5 className="card-title mt-2 fs-4 fw-bold">Buy Offline</h5>
                <p className="card-text text-muted">Go to the selected store, inspect the product, and buy instantly — no waiting for deliveries.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
