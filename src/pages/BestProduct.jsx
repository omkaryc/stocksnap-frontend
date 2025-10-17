import React from 'react';
// Assuming you have imported Bootstrap CSS into your main index.js or App.js
// e.g., import 'bootstrap/dist/css/bootstrap.min.css';
import './Product.css'; // Custom styles for unique elements

const BestProduct = ({ modelImage, shoeImage, clothesStack }) => {
  return (
    // Use 'container-fluid' for full width or 'container' for fixed width
    <section className="hero-container container-fluid p-0 mt-5">
      <div className="hero-content-wrapper d-flex align-items-center position-relative">
        
        {/* Main Model Area - Custom Positioned */}
        <div className="hero-model-area position-absolute h-100">
          <div className="model-image-placeholder h-100 position-relative">
            {/* The model image needs to be rendered without a white background
                to blend with the hero background color. */}
            <img 
              src={modelImage || "https://preview.colorlib.com/theme/estore/assets/img/categori/card-man.png.webp"} 
              alt="Man wearing sunglasses, plaid shirt, holding a bag" 
              className="model-image "
            />
            {/* Background text decoration */}
          
          </div>
        </div>
        
        {/* Text and Button Area - Column for alignment */}
        {/* Using a column offset to push content to the right */}
        <div className="col-12 col-lg-7 offset-lg-5 ps-lg-5 py-5 hero-text-area">
          <h1 className="hero-title">
            Find The Best Product from Our Shop
          </h1>
          <p className="hero-description text-muted">
            Designers who are interesten creating state ofthe.
          </p>
          <button className="hero-shop-button btn btn-dark text-uppercase mt-3">
            Shop Now
          </button>
        </div>

        {/* Product Decorations - Custom Positioned */}
        <div className="hero-product-decorations position-absolute w-100 h-100">
          {/* Shoe Decoration (Top Right) */}
         
          {/* Clothes Stack Decoration (Bottom Right) */}
          <img 
            src={clothesStack || "https://preview.colorlib.com/theme/estore/assets/img/categori/card-shape.png.webp"} 
            alt="Stack of clothes decoration" 
            className="clothes-decoration position-absolute"
          />
        </div>
      </div>
    </section>
  );
};

export default BestProduct;