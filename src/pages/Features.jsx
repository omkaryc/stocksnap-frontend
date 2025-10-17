import React from "react";
import "../styles/EventSection.css"; 
export default function Features() {
  const features = [
    {
      title: "Find Nearby Stores",
      desc: "Instantly locate stores around you that carry the product you want—distance and hours included.",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M12 21s7-4.686 7-10a7 7 0 10-14 0c0 5.314 7 10 7 10z" stroke="#0d6efd" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="11" r="2.5" fill="#0d6efd"/>
        </svg>
      ),
    },
    {
      title: "Accurate Availability",
      desc: "Real-time stock indicators to know whether an item is available before you visit.",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M3 7h18M3 12h12M3 17h18" stroke="#198754" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      title: "Compare Prices",
      desc: "See prices from multiple nearby stores side-by-side to pick the best deal.",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M21 11L13 3 3 13l8 8 10-10z" stroke="#fd7e14" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="16.5" cy="8.5" r="1" fill="#fd7e14"/>
        </svg>
      ),
    },
    {
      title: "Support Local Businesses",
      desc: "Help neighborhood stores thrive by choosing offline purchases and building community.",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M3 9l9-6 9 6v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="#6f42c1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12h6v10" stroke="#6f42c1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      title: "No Waiting for Delivery",
      desc: "Pick up products immediately—inspect before you buy and avoid delivery delays.",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M3 7h13l3 6v5a1 1 0 01-1 1H6a1 1 0 01-1-1V7z" stroke="#0dcaf0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 3v4M8 3v4" stroke="#0dcaf0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-5 mt-5" id="features">
      <div className="container ">
        <div className="text-center mb-4">
          <h2 className="h1 fw-bold">Why Choose StockSnap</h2>
          <p className="text-muted mb-0">Smart, fast, and local — everything you need to find offline products easily.</p>
        </div>

        <div className="row g-4 mt-4 ">
          {features.map((f, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <div className="d-flex align-items-start gap-3 bg-white p-4 rounded  h-100 shadowclass">
                <div className="flex-shrink-0" aria-hidden>
                  {f.icon}
                </div>
                <div>
                  <h5 className="mb-1">{f.title}</h5>
                  <p className="mb-0 text-muted small">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
